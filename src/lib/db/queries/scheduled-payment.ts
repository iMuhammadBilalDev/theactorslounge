import { prisma } from '@/lib/db'
import type { ScheduledPayment } from '@/lib/db'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'

export class ScheduledPaymentStore {
	static async add(
		date: Date,
		amount: number,
		stripeCustomerId: string,
		reminderEmailDate: Date,
		reminderEmailAddress: string,
		customerFirstName: string,
		customerLastName: string,
	): Promise<number | null> {
		try {
			if (!date || !amount || !stripeCustomerId) {
				throw new Error(
					'`data`, `amount` or `stripeCustomerId` falsy during ScheduledPayment record creation.',
				)
			}
			if (!prisma.scheduledPayment) {
				throw new Error(
					'ScheduledPayment model is not defined in Prisma client.',
				)
			}
			const createdRecord = await prisma.scheduledPayment.create({
				data: {
					date,
					amount,
					stripeCustomerId,
					reminderEmailDate,
					reminderEmailAddress,
					customerFirstName,
					customerLastName,
				},
			})
			return createdRecord.id
		} catch (error) {
			Logger.error(error as string)
			throw error
		}
	}

	static async fetchPaymentsDueToday(): Promise<ScheduledPayment[]> {
		try {
			const dueToday = await prisma.scheduledPayment.findMany({
				where: {
					date: {
						gte: this.getDateTodayStart(),
						lte: this.getDateTodayEnd(),
					},
					paid: false,
				},
			})
			return dueToday
		} catch (error) {
			Logger.error('Error fetching due payments for today:', error as string)
			throw error
		}
	}

	static async updateStatusToPaid(id: number) {
		try {
			if (!id) throw new Error('Record ID not provided.')
			return await prisma.scheduledPayment.update({
				where: { id: id },
				data: { paid: true },
			})
		} catch (error) {
			Logger.error('Error updating payments as paid:', error as string)
			throw error
		}
	}

	static async fetchEmailRemindersDueToday(): Promise<ScheduledPayment[]> {
		try {
			const dueToday = await prisma.scheduledPayment.findMany({
				where: {
					reminderEmailDate: {
						gte: this.getDateTodayStart(),
						lte: this.getDateTodayEnd(),
					},
					paid: false,
				},
			})
			return dueToday
		} catch (error) {
			Logger.error(
				'Error fetching due email reminders for today:',
				error as string,
			)
			throw error
		}
	}

	static getDateTodayStart(): Date {
		const date = new Date()
		date.setHours(0, 0, 0, 0)
		return date
	}
	static getDateTodayEnd(): Date {
		const date = new Date()
		date.setHours(23, 59, 59, 999)
		return date
	}
}
