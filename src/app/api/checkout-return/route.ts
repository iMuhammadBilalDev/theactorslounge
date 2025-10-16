import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'
import { markDealAsWon } from '@/lib/crm/deal.actions'

export async function GET(request: Request) {
	const { searchParams, origin } = new URL(request.url)
	const stripeSessionId = searchParams.get('session_id')

	Logger.info('Processing checkout return')
	console.log('Checkout return details:', {
		stripeSessionId: stripeSessionId,
		origin: origin,
		hasSessionId: !!stripeSessionId
	})

	let urlComplete = `${origin}/signup/completed`
	let urlError = `${origin}/signup/cancelled`

	if (!stripeSessionId) {
		console.warn('No Stripe session ID provided, redirecting to error page')
		return NextResponse.redirect(urlError)
	}

	try {
		// Retrieve Stripe session details
		console.log('Retrieving Stripe session details')
		const stripeSession =
			await stripe.checkout.sessions.retrieve(stripeSessionId)

		if (!stripeSession) {
			Logger.error(
				`Could not retrieve Stripe session via Stripe API for session: ${stripeSessionId}`,
				null,
				{
					context: { 'Stripe Session': stripeSession },
					extra: { stripeSessionId },
				},
			)
			return NextResponse.redirect(urlError)
		}

		console.log('Stripe session retrieved successfully:', {
			sessionId: stripeSession.id,
			paymentStatus: stripeSession.payment_status,
			customerEmail: stripeSession.customer_email,
			metadata: stripeSession.metadata
		})

		if (stripeSession.metadata?.renewal === 'Yes') {
			urlComplete = `${origin}/renew/completed`
			urlError = `${origin}/renew/cancelled`
			console.log('Renewal checkout detected, updated URLs')
		}

		if (stripeSession.payment_status === 'unpaid') {
			console.warn('Payment status is unpaid, redirecting to error page')
			return NextResponse.redirect(urlError)
		}

		let dealId: any = stripeSession.metadata?.deal_id
		if (!dealId) {
			Logger.error('Deal ID is missing in Stripe metadata.', null, {
				context: { 'Stripe Session': stripeSession },
			})
			console.warn('Deal ID missing in metadata, continuing without marking deal as won')
		} else {
			dealId = parseInt(dealId)
			console.log('Marking deal as won:', { dealId: dealId })
			// ✅ Mark deal as won
			await markDealAsWon(dealId)
			console.log('Deal marked as won successfully')
		}

		console.log('Checkout return processing completed successfully, redirecting to:', urlComplete)
		return NextResponse.redirect(urlComplete)
	} catch (error) {
		Logger.error('Error processing Stripe session.', augmentError(error), {
			extra: { stripeSessionId },
		})
		console.error('Error processing checkout return:', {
			error: error,
			stripeSessionId: stripeSessionId
		})
		return NextResponse.redirect(urlError)
	}
}
