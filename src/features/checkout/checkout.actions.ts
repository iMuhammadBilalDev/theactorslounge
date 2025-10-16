'use server'

import type { CheckoutState, CompletedCheckoutSession } from './checkout.types'
import type { CheckoutSession } from '@/lib/db'
import {
	addProductToDeal,
	createDeal,
	createPerson,
	deleteDeal,
	fetchBeginnerProductByLocation,
	fetchProductsFromDeal,
	findCheckoutStartDeal,
	findPersonByEmail,
	findRenewalDeal,
	updateCheckoutDealToCompleted,
	updatePerson,
} from '@/lib/crm'
import type { CreatePersonCrmRequest } from '@/lib/crm'
import { createNote } from '@/lib/crm/note.actions'
import {
	chargeCustomer,
	createStripeCheckoutSession,
	formatAmountForStripe,
	getPriceIdByLookupKey,
	getSubscriptionFromInvoice,
	stripeAmountToPrice,
	updateStripeSubscriptionSchedule,
} from '@/lib/stripe'
import Stripe from 'stripe'
import { headers } from 'next/headers'
import { CheckoutSessionStore } from '@/lib/db/queries/checkout'
import { ScheduledPaymentStore } from '@/lib/db/queries/scheduled-payment'
import {
	removeDateOrdinalSuffix,
	convertUnixTimestampToDate,
} from '@/util/date'
import { formatPrice } from '@/util/price'
import { isCheckoutStateEmpty } from './checkout.session'
import type { ScheduledPayment } from '@prisma/client'
import { addMonths, format } from 'date-fns'
import { postToZapierWebhook } from '@/lib/zapier/zapier.actions'
import { fetchNextTermYearSeason } from '@/lib/crm/product.actions'
import { updateInstalmentDealToPaymentReceived } from '@/lib/crm/deal.actions'
import { Logger } from '@/util/logger'
import { withErrorHandler, augmentError } from '@/util/errors'

export const completeCheckout = async (
	stripeSession: Stripe.Checkout.Session,
): Promise<void> => {
	let checkout: CompletedCheckoutSession | undefined
	let resultDb: CheckoutSession | null | undefined
	
	Logger.info('Starting checkout completion process')
	console.log('Checkout completion details:', {
		stripeSessionId: stripeSession.id,
		customerEmail: stripeSession.customer_email,
		paymentStatus: stripeSession.payment_status,
		metadata: stripeSession.metadata
	})
	
	try {
		checkout = await fetchCheckoutFromStripeSession(stripeSession)
		console.log('Fetched checkout from Stripe session:', {
			checkoutId: checkout.db.id,
			paymentOption: checkout.paymentOption,
			email: checkout.email
		})
		
		resultDb = await CheckoutSessionStore.markCompleted(
			checkout.db.id,
			stripeSession.id,
		)
		console.log('Marked checkout as completed in database:', {
			checkoutId: checkout.db.id,
			stripeSessionId: stripeSession.id
		})
		
		await updateCRMCheckoutCompleted(checkout)
		console.log('Updated CRM with completed checkout:', {
			dealId: checkout.dealId,
			paymentOption: checkout.paymentOption
		})

		// Deposit
		if (checkout.paymentOption === 'deposit') {
			Logger.info('Processing deposit payment - registering scheduled payment')
			await registerScheduledPayment(checkout)
			console.log('Registered scheduled payment for deposit:', {
				remainingAmount: checkout.termPriceRemaining,
				dueDate: checkout.termBalanceDueDate
			})
		}
		// Instalments
		if (checkout.paymentOption === 'instalments') {
			Logger.info('Processing instalment payment - setting up schedule')
			await setInstalmentPlanSchedule(checkout)
			console.log('Set up instalment plan schedule:', {
				subscriptionId: checkout.stripe.subscriptionId
			})
		}
		
		Logger.info('Checkout completion process finished successfully')
	} catch (error) {
		Logger.error('Checkout completion failed', error)
		console.error('Checkout completion error details:', {
			stripeSessionId: stripeSession.id,
			checkoutId: checkout?.db?.id,
			error: error
		})
		throw augmentError(error, {
			functionName: 'completeCheckout',
			params: { stripeSession },
			vars: {
				checkout,
			},
			apiResponses: {
				'CheckoutSessionStore.markCompleted': resultDb,
			},
		})
	}
}

const fetchCheckoutFromStripeSession = async (
	stripeSession: Stripe.Checkout.Session,
): Promise<CompletedCheckoutSession> => {
	const dbId = stripeSession.metadata?.db_id
	let dbRecord: CheckoutSession | null = null
	
	// Try to find the record by db_id first
	if (dbId) {
		dbRecord = await CheckoutSessionStore.findById(dbId)
	}
	
	// If not found by db_id, try by email
	if (!dbRecord && stripeSession.customer_email) {
		dbRecord = await CheckoutSessionStore.findByEmail(
			stripeSession.customer_email,
		)
	}
	
	// If still not found, log detailed information and throw error
	if (!dbRecord) {
		const errorMessage = `No database record found for Stripe session ${stripeSession.id}. Searched for db_id: ${dbId}, email: ${stripeSession.customer_email}`
		console.error(errorMessage, {
			stripeSessionId: stripeSession.id,
			dbId,
			customerEmail: stripeSession.customer_email,
			metadata: stripeSession.metadata
		})
		throw new Error(errorMessage)
	}
	
	const stripeCustomerId = extractStripeCustomerId(stripeSession.customer)
	if (!stripeCustomerId) {
		throw new Error(
			`Could not find Stripe customer ID for Stripe session: ${stripeSession.id}`,
		)
	}

	// @ts-expect-error
	const checkoutSession: CheckoutState = dbRecord?.formData as
		| CheckoutState
		| undefined
	
	// Handle missing or corrupted formData
	if (!checkoutSession) {
		const errorMessage = `Database record found but formData is missing or corrupted. Record ID: ${dbRecord.id}`
		console.error(errorMessage, {
			recordId: dbRecord.id,
			hasFormData: !!checkoutSession,
			formDataType: typeof dbRecord.formData,
			formDataValue: dbRecord.formData
		})
		throw new Error(errorMessage)
	}
	
	// Handle missing paymentOption - try to extract from formData or use default
	if (!dbRecord?.paymentOption) {
		console.warn(`Payment option missing from database record ${dbRecord.id}, attempting to extract from formData`)
		// Try to get payment option from formData
		if (checkoutSession.paymentOption) {
			dbRecord.paymentOption = checkoutSession.paymentOption
		} else {
			// Default to full payment if no option found
			dbRecord.paymentOption = 'full'
			console.warn(`No payment option found, defaulting to 'full' for record ${dbRecord.id}`)
		}
	}
	
	checkoutSession.paymentOption = dbRecord.paymentOption
	const isSubscription = stripeSession.mode === 'subscription'

	const checkout: CompletedCheckoutSession = {
		...checkoutSession,
		db: dbRecord,
		stripe: {
			sessionId: stripeSession.id,
			customerId: extractStripeCustomerId(stripeSession.customer),
			subscriptionId: extractStripeSubscriptionId(stripeSession.subscription),
			paidFormatted: getPaymentAmountFormatted(
				dbRecord?.paymentOption,
				checkoutSession,
			),
			paymentDate: new Date(stripeSession.created * 1000),
			paymentCurrency: stripeSession.currency || 'gbp',
			isSubscription: isSubscription,
			dashboardPaymentUrl: buildStripeDashboardPaymentUrl(
				stripeSession,
				isSubscription,
			),
		},
	}

	return checkout
}

const extractStripeCustomerId = (
	customer: string | Stripe.Customer | Stripe.DeletedCustomer | null,
): string | null => {
	if (!customer) return null
	return typeof customer === 'string' ? customer : customer.id
}

const extractStripeSubscriptionId = (
	subscription: string | Stripe.Subscription | null,
): string | null => {
	if (!subscription) return null
	return typeof subscription === 'string' ? subscription : subscription.id
}

const buildStripeDashboardPaymentUrl = (
	stripeObject: Stripe.Checkout.Session | Stripe.Invoice,
	isSubscription: boolean,
): string | null => {
	if (isSubscription && stripeObject.subscription) {
		return `${process.env.STRIPE_SUBSCRIPTION_BASEURL}${stripeObject.subscription}`
	} else if (stripeObject.payment_intent) {
		return `${process.env.STRIPE_PAYMENT_BASEURL}${stripeObject.payment_intent}`
	}
	return null
}

const getPaymentAmountFormatted = (
	paymentOption: string,
	checkoutData: CheckoutState,
): string => {
	switch (paymentOption) {
		case 'deposit':
			return checkoutData.termPriceDepositFormatted
		case 'instalments':
			return checkoutData.termPriceInstalmentFormatted
		default:
			return checkoutData.termPriceFullFormatted
	}
}

const updateCRMCheckoutCompleted = async (
	checkout: CompletedCheckoutSession,
) => {
	let resultCrmDeal: any = undefined
	let resultCrmNote: any = undefined
	if (typeof checkout.dealId === 'number') {
		resultCrmDeal = await updateCheckoutDealToCompleted(
			checkout.dealId,
			checkout.experienceLevel === 'beginner',
			checkout.paymentOption === 'deposit',
			checkout.paymentOption === 'instalments',
		)
		if (checkout.stripe.dashboardPaymentUrl) {
			resultCrmNote = await createNote({
				dealId: checkout.dealId,
				content: `(Auto-Gen) <a href="${checkout.stripe.dashboardPaymentUrl}">Payment Received via Stripe</a>: ${checkout.stripe.paidFormatted} at ${checkout.stripe.paymentDate.toLocaleString()}`,
			}).catch((error) => {
				throw augmentError(error, {
					functionName: 'updateCRMCheckoutCompleted',
					params: { checkout },
					apiResponses: {
						updateCheckoutDealToCompleted: resultCrmDeal,
						createNote: resultCrmNote,
					},
				})
			})
		}
	}
}

export const registerScheduledPayment = async (
	checkout: CompletedCheckoutSession,
) => {
	const amountStripeFormat = formatAmountForStripe(
		checkout.termPriceRemaining,
		checkout.stripe.paymentCurrency,
	)
	const dateWithoutOrdinalSuffix = removeDateOrdinalSuffix(
		checkout.termBalanceDueDate,
	)
	const remainingBalanceDue = new Date(dateWithoutOrdinalSuffix)
	if (isNaN(remainingBalanceDue.getTime())) {
		throw new Error('Invalid date format for remainingBalanceDue.')
	}
	const reminderDaysBefore = 3 // (TODO: Put in Sanity)
	const reminderEmailDate = new Date(remainingBalanceDue)
	reminderEmailDate.setDate(reminderEmailDate.getDate() - reminderDaysBefore)

	if (!checkout.stripe.customerId) {
		throw new Error('Missing stripe customer Id, cannot schedule payment')
	}
	await ScheduledPaymentStore.add(
		remainingBalanceDue,
		amountStripeFormat,
		checkout.stripe.customerId,
		reminderEmailDate,
		checkout.email,
		checkout.firstName,
		checkout.lastName,
	)
}

export const fetchStripeCheckoutUrl = withErrorHandler(
	async (checkoutState: CheckoutState) => {
		console.log('Starting Stripe checkout session creation:', {
			email: checkoutState.email,
			firstName: checkoutState.firstName,
			lastName: checkoutState.lastName,
			paymentOption: checkoutState.paymentOption,
			termTitle: checkoutState.termTitle,
			classLocation: checkoutState.classLocation,
			renewProductId: checkoutState.renewProductId
		})
		
		let lineItem = checkoutState.termTitle
		let price = checkoutState.termPriceFull
		if (checkoutState.paymentOption === 'deposit') {
			lineItem = `${lineItem} Deposit`
			price = checkoutState.termPriceDeposit
		}

		const origin: string = (headers().get('origin') as string) || ''
		const successUrl = new URL(`${origin}/api/checkout-return`)
		const urlSegment = checkoutState.renewProductId ? 'renew' : 'signup'
		const cancelUrl = `${origin}/${urlSegment}/cancelled`
		
		console.log('Stripe checkout URLs configured:', {
			successUrl: successUrl.href,
			cancelUrl: cancelUrl,
			origin: origin
		})

		let priceId: string | null = null
		let lookupKey: string | undefined = undefined
		try {
			if (checkoutState.paymentOption === 'instalments') {
				const keySuffix = 'INSTALMENT'
				lookupKey = `${checkoutState.classLocation.split(' ').join('-').toUpperCase()}-${keySuffix}`
				priceId = await getPriceIdByLookupKey(lookupKey)
				if (!priceId) {
					throw new Error(`Price ID not found for lookup key: ${lookupKey}`)
				}
			}
		} catch (error) {
			throw augmentError(error, {
				functionName: 'fetchStripeCheckoutUrl',
				params: { checkoutState },
				vars: { lookupKey, paymentOption: checkoutState.paymentOption },
			})
		}

		let stripeCheckoutProductDesc = ''
		if (checkoutState.paymentOption === 'deposit') {
			stripeCheckoutProductDesc =
				'Pay a deposit now and the remaining balance later.'
		}

		let stripeCheckoutFooterText = ''
		if (checkoutState.paymentOption === 'instalments') {
			stripeCheckoutFooterText = `You will be charged ${checkoutState.termPriceInstalmentFormatted} for the first instalment today, ${checkoutState.termPriceInstalmentFormatted} on ${checkoutState.instalmentTwoDate} for the second instalment and ${checkoutState.termPriceInstalmentFormatted} on ${checkoutState.instalmentThreeDate} for the final instalment.`
		}
		if (checkoutState.paymentOption === 'deposit') {
			stripeCheckoutFooterText = `You will be charged ${checkoutState.termPriceDepositFormatted} for the deposit today and ${checkoutState.termPriceRemainingFormatted} on ${checkoutState.termBalanceDueDate} for the remaining balance.`
		}

		const isInstalmentPlan = checkoutState.paymentOption === 'instalments'

		const stripeSessionMetadata = {
			source: 'website',
			db_id: checkoutState.dbId,
			deal_id: checkoutState.dealId.toString(),
			renewal: checkoutState.renewProductId ? 'Yes' : 'No',
			firstName: checkoutState.firstName,
			lastName: checkoutState.lastName,
			paymentOption: checkoutState.paymentOption,
			remainingBalance: checkoutState.termPriceRemainingFormatted,
			remainingBalanceDate: checkoutState.termBalanceDueDate,
			instalmentPrice: checkoutState.termPriceInstalmentFormatted,
			instalmentTwoDate: checkoutState.instalmentTwoDate,
			instalmentThreeDate: checkoutState.instalmentThreeDate,
		}

		// (Add Pipedrive deal ID to Stripe subscription)
		const stripeSubscriptionMetadata: Stripe.Metadata = {}
		if (
			typeof checkoutState.dealId === 'number' ||
			typeof checkoutState.dealId === 'string'
		) {
			stripeSubscriptionMetadata.deal_id = checkoutState.dealId.toString()
		}

		try {
			console.log('Creating Stripe checkout session with parameters:', {
				subscription: isInstalmentPlan,
				productPrice: formatAmountForStripe(price, 'gbp'),
				productPriceId: priceId,
				productName: lineItem,
				customerEmail: checkoutState.email,
				metadata: stripeSessionMetadata
			})
			
			const response = await createStripeCheckoutSession({
				subscription: isInstalmentPlan,
				productPrice: formatAmountForStripe(price, 'gbp'),
				productPriceId: priceId,
				productName: lineItem,
				productDescription: stripeCheckoutProductDesc,
				successUrl: successUrl.href,
				cancelUrl: cancelUrl,
				customerEmail: checkoutState.email,
				footerText: stripeCheckoutFooterText,
				buttonLabel: 'book',
				metadata: stripeSessionMetadata,
				metadataSubscription: isInstalmentPlan
					? stripeSubscriptionMetadata
					: null,
			})
			
			if (response.url) {
				console.log('Stripe checkout session created successfully:', {
					checkoutUrl: response.url
				})
				return response
			}
			throw new Error(
				'Failed to create Stripe Checkout Session: No URL returned.',
			)
		} catch (error) {
			console.error('Failed to create Stripe checkout session:', {
				error: error,
				checkoutState: {
					email: checkoutState.email,
					paymentOption: checkoutState.paymentOption,
					termTitle: checkoutState.termTitle
				}
			})
			throw augmentError(error, {
				functionName: 'fetchStripeCheckoutUrl',
				params: { checkoutState },
				context: { stripeSessionMetadata },
			})
		}
	},
	'fetchStripeCheckoutUrl',
)

export const recordPaymentOption = async (
	dbId: string,
	paymentOption: string,
) => {
	try {
		await CheckoutSessionStore.updatePaymentOption(dbId, paymentOption)
	} catch (error) {
		Logger.error('Failed to record customer payment option', error, {
			extra: {
				dbId,
				paymentOption,
			},
		})
		// Don't throw error - this is not critical for checkout flow
	}
}

export const chargeRemainingBalance = async (payment: ScheduledPayment) => {
	try {
		const { stripeCustomerId, amount, customerFirstName, customerLastName } =
			payment
		const transactionalEmailData = {
			firstName: customerFirstName,
			lastName: customerLastName,
			paymentOption: 'deposit',
		}
		const stripePaymentId = await chargeCustomer(
			stripeCustomerId,
			amount,
			'Remaining balance',
			transactionalEmailData,
		)
		if (stripePaymentId) {
			await ScheduledPaymentStore.updateStatusToPaid(payment.id)
		} else {
			throw new Error('Stripe payment intent ID not returned.')
		}
	} catch (error) {
		Logger.error(
			`Error creating payment intent for payment ID: ${payment.id}:`,
			error,
			{ extra: { payment } },
		)
	}
}

export const triggerRemainingBalanceReminderEmail = async (
	scheduledPayment: ScheduledPayment,
) => {
	try {
		await postToZapierWebhook({
			endpoint: 'REMAINING_BALANCE_REMINDER',
			data: {
				'Email Address': scheduledPayment.reminderEmailAddress,
				'First Name': scheduledPayment.customerFirstName,
				'Last Name': scheduledPayment.customerLastName,
				'Payment Date': format(scheduledPayment.date, 'do MMMM'),
				Amount: stripeAmountToPrice(scheduledPayment.amount, 'gbp'),
			},
		})
	} catch (error) {
		Logger.error('Error with remaining balance email reminder', error, {
			extra: { scheduledPayment },
		})
	}
}

export const setInstalmentPlanSchedule = async (
	checkout: CompletedCheckoutSession,
) => {
	let updatedSchedule = undefined
	try {
		if (!checkout.stripe.subscriptionId) {
			throw new Error('Missing Stripe subscription ID')
		}
		const iterationsBeyondInitial = 2 // (TODO: Put in Sanity)
		updatedSchedule = await updateStripeSubscriptionSchedule(
			checkout.stripe.subscriptionId,
			iterationsBeyondInitial,
		)
		return updatedSchedule
	} catch (error) {
		throw augmentError(error, {
			functionName: 'setInstalmentPlanSchedule',
			params: { checkout },
			apiResponses: {
				updateStripeSubscriptionSchedule: updatedSchedule,
			},
		})
	}
}

export const calculateInstalmentDate = async (
	instalmentNumber: number,
): Promise<string> => {
	const today = new Date()
	return format(addMonths(today, instalmentNumber - 1), 'do MMMM')
}

export const saveNewRenewalCheckout = async (
	firstStageFormInput: CheckoutState,
) => {
	let personId, dealId, dbId, renewProductId
	try {
		let dbData = firstStageFormInput
		dbId = await CheckoutSessionStore.create(dbData).catch((error) => {
			Logger.error(`Could not save renewal checkout to database`, { dbData })
			throw error
		})
		const existingPerson = await findPersonByEmail(firstStageFormInput.email)
		if (!existingPerson?.id) {
			Logger.info('Could not find person by email in CRM')
			return [undefined, undefined, undefined, undefined]
		}
		personId = personId = existingPerson?.id
		const renewalDeal = await findRenewalDeal(personId)

		// @ts-expect-error
		dealId = renewalDeal?.id
		if (!dealId) {
			Logger.info('Could not find renewal deal in CRM')
			return [undefined, undefined, undefined, undefined]
		}
		const renewalProduct = await fetchProductsFromDeal(dealId, 1)

		// @ts-expect-error
		if (!renewalProduct || !renewalProduct.id) {
			Logger.info('Could not find renewal deal product in CRM')
			return [undefined, undefined, undefined, undefined]
		}
		// @ts-expect-error
		renewProductId = renewalProduct.id
	} catch (error) {
		Logger.error('Failed to save new renewal checkout', error, {
			extra: {
				dbId,
				personId,
				dealId,
				renewProductId,
				firstStageFormInput,
			},
		})
		throw error
	}
	return [dbId, personId, dealId, renewProductId]
}

export const updateCRMInstalmentReceived = async (
	stripeInvoice: Stripe.Invoice,
) => {
	let stripeSubscription: any = undefined
	let stripeDashboardUrl: string | null | undefined = undefined
	let resultCrmNote: any = undefined
	let dealId: number | undefined = undefined
	let amountPaid: string | undefined = undefined
	let datePaid: string | undefined = undefined

	try {
		stripeSubscription = await getSubscriptionFromInvoice(stripeInvoice)
		dealId = Number(stripeSubscription?.metadata?.deal_id)

		if (!isNaN(dealId)) {
			await updateInstalmentDealToPaymentReceived(dealId)
		} else {
			throw new Error('Could not establish valid deal ID')
		}

		stripeDashboardUrl = buildStripeDashboardPaymentUrl(stripeInvoice, true)

		if (stripeDashboardUrl) {
			amountPaid = stripeAmountToPrice(
				stripeInvoice.amount_paid,
				stripeInvoice.currency,
			)
			datePaid = convertUnixTimestampToDate(
				stripeInvoice.status_transitions.paid_at,
			)
			resultCrmNote = await createNote({
				dealId: dealId,
				content: `(Auto-Gen) <a href="${stripeDashboardUrl}">Payment Received via Stripe</a>: ${amountPaid}${datePaid ? ` at ${datePaid}` : ``}`,
			}).catch((error) => {
				throw error
			})
		}
	} catch (error) {
		throw augmentError(error, {
			functionName: 'updateCRMInstalmentReceived',
			params: { stripeInvoice },
			apiResponses: {
				getSubscriptionFromInvoice: stripeSubscription,
				createNote: resultCrmNote,
			},
		})
	}
}
