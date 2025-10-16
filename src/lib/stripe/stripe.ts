'server-only'

import Stripe from 'stripe'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
	apiVersion: '2024-06-20', // https://github.com/stripe/stripe-node#configuration
})

export interface CreateStripeCheckoutSessionRequest {
	productPrice?: number
	productPriceId?: string | null
	productName: string
	productDescription?: string
	successUrl: string
	cancelUrl: string
	customerEmail?: string
	metadata?: Stripe.Metadata
	metadataSubscription?: Stripe.Metadata | null
	footerText?: string
	buttonLabel?: 'pay' | 'book' | 'donate'
	currency?: string
	subscription?: boolean
}

export async function createStripeCheckoutSession(
	config: CreateStripeCheckoutSessionRequest,
): Promise<{ clientSecret: string | null; url: string | null }> {
	const {
		productPrice,
		productPriceId,
		productName,
		productDescription,
		successUrl,
		cancelUrl,
		customerEmail,
		metadata,
		metadataSubscription,
		footerText,
		buttonLabel = 'pay',
		currency = 'gbp',
		subscription = false,
	} = config

	const result: {
		url: string | null
		clientSecret: string | null
	} = {
		url: null,
		clientSecret: null,
	}
	if (!productPrice || !productName || !successUrl || !cancelUrl) return result

	const requestPrice = productPriceId
		? {
				price: productPriceId,
			}
		: {
				price_data: {
					currency: currency,
					product_data: {
						name: productName,
						...(productDescription && { description: productDescription }),
					},
					unit_amount: productPrice,
				},
			}

	const stripeRequest: Stripe.Checkout.SessionCreateParams = {
		mode: subscription ? 'subscription' : 'payment',
		payment_method_types: ['card'],
		line_items: [
			{
				quantity: 1,
				...requestPrice,
			},
		],
		...(!subscription && { customer_creation: 'always' }),
		...(!subscription && {
			payment_intent_data: {
				setup_future_usage: 'off_session',
				metadata: metadata
			},
		}),
		...(subscription &&
			metadataSubscription && {
				subscription_data: { metadata: metadataSubscription },
			}),
		cancel_url: cancelUrl,
		...(footerText && { custom_text: { submit: { message: footerText } } }),
		...(!subscription && { submit_type: buttonLabel }),
	}

	let paramSeparator = successUrl.indexOf('?') !== -1 ? '&' : '?'
	stripeRequest.success_url = `${successUrl}${paramSeparator}session_id={CHECKOUT_SESSION_ID}`
	if (customerEmail) stripeRequest.customer_email = customerEmail
	if (metadata) stripeRequest.metadata = metadata

	const checkoutSession: Stripe.Checkout.Session =
		await stripe.checkout.sessions.create(stripeRequest)

	result.clientSecret = checkoutSession.client_secret
	result.url = checkoutSession.url
	return result
}

export function formatAmountForStripe(
	amount: number,
	currency: string,
): number {
	let numberFormat = new Intl.NumberFormat(['en-US'], {
		style: 'currency',
		currency: currency,
		currencyDisplay: 'symbol',
	})
	const parts = numberFormat.formatToParts(amount)
	let zeroDecimalCurrency: boolean = true
	for (let part of parts) {
		if (part.type === 'decimal') {
			zeroDecimalCurrency = false
		}
	}
	return zeroDecimalCurrency ? amount : Math.round(amount * 100)
}

export function stripeAmountToPrice(amount: number, currency: string): string {
	let numberFormat = new Intl.NumberFormat(['en-US'], {
		style: 'currency',
		currency: currency,
		currencyDisplay: 'symbol',
	})
	const parts = numberFormat.formatToParts(amount)
	let zeroDecimalCurrency = true
	for (let part of parts) {
		if (part.type === 'decimal') {
			zeroDecimalCurrency = false
			break
		}
	}
	const formattedAmount = zeroDecimalCurrency ? amount : amount / 100
	return numberFormat.format(formattedAmount)
}

export async function getPriceIdByLookupKey(
	key: string,
): Promise<string | null> {
	let prices: Stripe.Response<Stripe.ApiList<Stripe.Price>> | undefined
	try {
		prices = await stripe.prices.list({
			lookup_keys: [key],
			expand: ['data.product'],
		})
		if (prices.data.length === 0) {
			throw new Error(`Price not found for lookup key: ${key}`)
		}
		return prices.data[0].id
	} catch (error) {
		throw augmentError(error, {
			functionName: 'getPriceIdByLookupKey',
			params: { key },
			vars: {
				'prices.data.length': prices?.data.length,
				'prices.data': prices?.data,
				'prices.data[0]': prices?.data[0],
				'prices.data[0].id': prices?.data[0].id,
			},
			apiResponses: {
				'stripe.prices.list': prices,
			},
		})
	}
}

// Function to extract Stripe event data and verify signature
export async function extractStripeEventData(
	rawEventData: Buffer,
	signature: string,
) {
	const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET as string
	try {
		if (webhookSecret) {
			const event = stripe.webhooks.constructEvent(
				rawEventData,
				signature,
				webhookSecret,
			)
			return {
				type: event.type,
				data: event.data,
			}
		} else {
			return {
				// @ts-expect-error
				type: rawEventData.type,
				// @ts-expect-error
				data: rawEventData.data,
			}
		}
	} catch (error) {
		Logger.error('⚠️ Webhook signature verification failed:', error, {
			extra: { webhookSecretPresent: !!process.env.STRIPE_WEBHOOK_SECRET },
		})
		throw error
	}
}

export async function chargeCustomer(
	customerId: string,
	amount: number,
	description: string,
	metadata?: Stripe.Metadata,
): Promise<string> {
	if (!customerId || !amount) {
		throw new Error(
			'Customer ID and/or payment amount not provided to Stripe util. Cannot create payment intent.',
		)
	}
	try {
		// Fetch customer's payment method
		const paymentMethods = await stripe.paymentMethods.list({
			customer: customerId,
			type: 'card',
			limit: 1,
		})
		const paymentMethodId = paymentMethods.data[0].id
		if (!paymentMethodId) {
			throw new Error(
				'Customer payment method not found. Cannot create payment intent.',
			)
		}
		// Charge customer
		const paymentIntent: Stripe.PaymentIntent =
			await stripe.paymentIntents.create({
				customer: customerId,
				payment_method: paymentMethodId,
				amount: amount,
				description: description,
				currency: 'gbp',
				confirm: true,
				off_session: true,
				...(metadata && { metadata: metadata }),
			})

		return paymentIntent.id
	} catch (error) {
		throw error
	}
}

export async function updateStripeSubscriptionSchedule(
	subscriptionId: string,
	iterations: number,
	newPriceId?: string, // (TODO: Remove - old deposit 2nd phase price)
): Promise<Stripe.SubscriptionSchedule> {
	let priceId: string | Stripe.Price | Stripe.DeletedPrice | undefined =
		undefined
	let schedule: Stripe.SubscriptionSchedule | undefined = undefined
	let currentPhases: any = undefined
	let newPhase: Stripe.SubscriptionSchedule.Phase | undefined = undefined
	let updatedSchedule: Stripe.SubscriptionSchedule | undefined = undefined

	try {
		// Create new subscription schedule
		schedule = await stripe.subscriptionSchedules.create({
			from_subscription: subscriptionId,
		})

		// Update subscription schedule to set number of iterations
		priceId = newPriceId || schedule.phases[0].items[0].price
		if (!priceId) {
			throw new Error('Failed to retrieve subscription plan price ID')
		}
		currentPhases = schedule.phases.map(
			(phase: Stripe.SubscriptionSchedule.Phase) => ({
				start_date: phase.start_date,
				end_date: phase.end_date,
				items: phase.items,
			}),
		)
		newPhase = {
			items: [
				// @ts-expect-error
				{
					price: priceId,
					quantity: 1,
				},
			],
			iterations,
		}
		updatedSchedule = await stripe.subscriptionSchedules.update(schedule.id, {
			end_behavior: 'cancel',
			phases: [...currentPhases, newPhase],
		})
		return updatedSchedule
	} catch (error) {
		throw augmentError(error, {
			functionName: 'updateStripeSubscriptionSchedule',
			params: { subscriptionId, iterations },
			vars: { schedule, priceId, currentPhases, newPhase },
			apiResponses: {
				'subscriptionSchedules.create': schedule,
				'subscriptionSchedules.update': updatedSchedule,
			},
		})
	}
}

export async function getSubscriptionFromInvoice(
	stripeInvoice: Stripe.Invoice,
): Promise<Stripe.Subscription | null> {
	let invoice: Stripe.Invoice | undefined = undefined
	let subscription: Stripe.Subscription | undefined = undefined
	let subscriptionID = undefined
	try {
		if (!stripeInvoice) return null

		const subscriptionID =
			typeof stripeInvoice.subscription === 'string'
				? stripeInvoice.subscription
				: stripeInvoice.subscription?.id

		if (subscriptionID) {
			subscription = await stripe.subscriptions.retrieve(subscriptionID)
			return subscription
		} else {
			return null
		}
	} catch (error) {
		throw augmentError(error, {
			functionName: 'getSubscriptionFromInvoice',
			params: { stripeInvoice },
			vars: { subscriptionID },
			apiResponses: {
				'stripe.invoices.retrieve': invoice,
				'stripe.subscriptions.retrieve': subscription,
			},
		})
	}
}
