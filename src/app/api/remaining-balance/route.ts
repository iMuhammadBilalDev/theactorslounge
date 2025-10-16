import { NextRequest, NextResponse } from 'next/server'
import { ScheduledPaymentStore } from '@/lib/db/queries/scheduled-payment'
import {
	chargeRemainingBalance,
	triggerRemainingBalanceReminderEmail,
} from '@/features/checkout/checkout.actions'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'

export async function GET(req: NextRequest) {
	const authorizationHeader = req.headers.get('Authorization')
	if (process.env.NODE_ENV !== 'development') {
		if (authorizationHeader !== `Bearer ${process.env.CRON_SECRET}`) {
			return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
		}
	}

	const paymentsDueToday = await ScheduledPaymentStore.fetchPaymentsDueToday()
	const emailRemindersDueToday =
		await ScheduledPaymentStore.fetchEmailRemindersDueToday()
	const feedbackMessage = []

	if (
		(!paymentsDueToday || paymentsDueToday.length === 0) &&
		(!emailRemindersDueToday || emailRemindersDueToday.length === 0)
	) {
		return NextResponse.json({
			message: 'No payments or email reminders due today.',
		})
	}

	if (paymentsDueToday.length > 0) {
		await Promise.allSettled(
			paymentsDueToday.map(async (payment) => {
				try {
					await chargeRemainingBalance(payment)
					return { success: true, paymentId: payment.id }
				} catch (error) {
					Logger.error('Error with remaining balance charge', error, {
						context: { 'Scheduled Payment Record': payment },
					})
					return { success: false, paymentId: payment.id, error }
				}
			}),
		)
		feedbackMessage.push(
			`${paymentsDueToday.length} remaining balance payments charged.`,
		)
	}

	if (emailRemindersDueToday.length > 0) {
		await Promise.allSettled(
			emailRemindersDueToday.map(async (email) => {
				try {
					await triggerRemainingBalanceReminderEmail(email)
					return { success: true }
				} catch (error) {
					Logger.error('Error with remaining balance email reminder', error, {
						context: { 'Scheduled Payment Record': email },
					})
					return { success: false }
				}
			}),
		)
		feedbackMessage.push(
			`${emailRemindersDueToday.length} remaining balance email reminders sent.`,
		)
	}

	return NextResponse.json({ message: feedbackMessage.join(' ') })
}
