import { NextRequest, NextResponse } from 'next/server'
import { extractStripeEventData } from '@/lib/stripe'
import Stripe from 'stripe'
import {
	completeCheckout,
	updateCRMInstalmentReceived,
} from '@/features/checkout/checkout.actions'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'

async function handleErrorResponse(
	message: string,
	error: unknown,
	rawBody: string,
	event: any,
	stripeObject: Stripe.Checkout.Session | Stripe.Invoice | undefined,
): Promise<NextResponse> {
	const augmentedError = augmentError(error, {
		functionName: 'POST',
		params: { rawBody },
		context: {
			Event: event,
			'Stripe Session': stripeObject,
			'Raw Request Body': rawBody,
		},
	})
	Logger.error(message, augmentedError)
	return new NextResponse('An unexpected error occurred', { status: 500 })
}

export async function POST(request: NextRequest) {
	const signature = request.headers.get('stripe-signature') as string
	const rawBody = await request.text()
	let stripeSession: Stripe.Checkout.Session | undefined = undefined
	let event = undefined

	Logger.info('Received Stripe webhook')
	console.log('Webhook details:', {
		hasSignature: !!signature,
		bodyLength: rawBody.length,
		userAgent: request.headers.get('user-agent')
	})

	try {
		// Retrieve Stripe event data
		if (!rawBody) {
			Logger.error('Empty request body', { extra: { method: 'POST' } })
			return new NextResponse('Empty request body', { status: 400 })
		}
		event = await extractStripeEventData(Buffer.from(rawBody), signature)
		stripeSession = event.data.object as Stripe.Checkout.Session
		if (!event || !stripeSession) {
			throw new Error('Could not establish event or checkout session data')
		}

		Logger.info('Successfully parsed Stripe event')
		console.log('Event details:', {
			eventType: event.type,
			stripeSessionId: stripeSession.id,
			customerEmail: stripeSession.customer_email,
			paymentStatus: stripeSession.payment_status
		})
	} catch (error) {
		Logger.error('Error parsing Stripe webhook event', error, {
			extra: {
				hasSignature: !!signature,
				bodyLength: rawBody.length
			}
		})
		return await handleErrorResponse(
			'Error parsing Stripe event',
			error,
			rawBody,
			event,
			stripeSession,
		)
	}

	if (
		event.type !== 'checkout.session.completed' &&
		event.type !== 'invoice.paid'
	) {
		Logger.info('Ignoring Stripe event type')
		console.log('Ignored event:', { eventType: event.type })
		return new NextResponse(null, { status: 204 })
	}

	// Event: Checkout complete
	if (event.type === 'checkout.session.completed') {
		Logger.info('Processing checkout.session.completed event')
		
		// Website checkouts only
		if (stripeSession.metadata?.source !== 'website') {
		Logger.info('Ignoring non-website checkout')
		console.log('Non-website checkout:', { source: stripeSession.metadata?.source })
			return new NextResponse(null, { status: 204 })
		}
		
		try {
			Logger.info('Starting checkout completion process')
			await completeCheckout(stripeSession)
			Logger.info('Checkout completion process finished successfully')
		} catch (error) {
			Logger.error('Checkout completion failed', error, {
				extra: {
					stripeSessionId: stripeSession.id,
					customerEmail: stripeSession.customer_email,
					metadata: stripeSession.metadata
				}
			})
			return await handleErrorResponse(
				'Checkout complete op failed',
				error,
				rawBody,
				event,
				stripeSession,
			)
		}
	}

	// Event: New Subscription Payment
	if (event.type === 'invoice.paid') {
		Logger.info('Processing invoice.paid event')
		const stripeInvoice = event.data.object as Stripe.Invoice

		if (
			stripeInvoice.subscription &&
			stripeInvoice.billing_reason === 'subscription_cycle' &&
			stripeInvoice.paid === true
		) {
			Logger.info('Processing subscription cycle payment')
			console.log('Subscription payment details:', {
				invoiceId: stripeInvoice.id,
				subscriptionId: stripeInvoice.subscription,
				amountPaid: stripeInvoice.amount_paid
			})
			
			try {
				await updateCRMInstalmentReceived(stripeInvoice)
				Logger.info('Successfully updated CRM with instalment payment')
			} catch (error) {
				Logger.error('Instalment payment CRM update failed', error, {
					extra: {
						invoiceId: stripeInvoice.id,
						subscriptionId: stripeInvoice.subscription
					}
				})
				return await handleErrorResponse(
					'Instalment payment CRM update op failed',
					error,
					rawBody,
					event,
					stripeInvoice,
				)
			}
		} else {
		Logger.info('Ignoring invoice.paid event - not a subscription cycle payment')
		console.log('Ignored invoice details:', {
			hasSubscription: !!stripeInvoice.subscription,
			billingReason: stripeInvoice.billing_reason,
			paid: stripeInvoice.paid
		})
		}
	}

	Logger.info('Stripe webhook processed successfully')
	return new NextResponse(JSON.stringify({ received: true }), { status: 200 })
}
