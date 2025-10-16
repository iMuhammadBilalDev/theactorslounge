import { prisma } from '@/lib/db'
import type { Prisma, CheckoutSession } from '@/lib/db'

type QueryData = Record<string, any>

export class CheckoutSessionStore {
	// Create a new checkout session or update if it already exists
	static async upsert(
		data: QueryData,
		completed?: boolean,
		paymentRef?: string,
	): Promise<string> {
		// Change return type to Promise<string> to return the ID
		let recordId: string

		const dbRecord = await prisma.checkoutSession.findFirst({
			where: {
				email: data.email,
			},
			orderBy: {
				createdAt: 'desc',
			},
		})

		if (dbRecord) {
			// Remove sensitive fields before storing in database
			const { password, passwordConfirm, ...secureData } = data
			
			// Update the existing session
			const query: Prisma.CheckoutSessionUpdateArgs = {
				where: {
					id: dbRecord.id,
				},
				data: {
					formData: secureData as Prisma.InputJsonValue,
					updatedAt: new Date(),
					...(completed !== undefined && { completed }),
					...(paymentRef && { stripeSessionId: paymentRef }),
				},
			}
			if (completed !== undefined) {
				query.data = {
					...query.data,
					completed,
				}
			}
			if (paymentRef) {
				query.data = {
					...query.data,
					stripeSessionId: paymentRef,
				}
			}
			const updatedRecord = await prisma.checkoutSession.update(query)
			recordId = updatedRecord.id
		} else {
			// Create a new session
			recordId = await this.create(data)
		}

		return recordId
	}

	static async create(data: QueryData): Promise<string> {
		// Remove sensitive fields before storing in database
		const { password, passwordConfirm, ...secureData } = data
		
		const createdRecord = await prisma.checkoutSession.create({
			data: {
				email: data.email as string,
				formData: secureData as Prisma.InputJsonValue,
			},
		})
		return createdRecord.id // Capture the newly created record's ID
	}

	static async updatePaymentOption(
		dbId: string,
		paymentOption: string,
	): Promise<CheckoutSession | null> {
		try {
			return await prisma.checkoutSession.update({
				where: { id: dbId },
				data: { paymentOption },
			})
		} catch (error) {
			console.error('Failed to update payment option for record:', dbId, error)
			throw new Error(`Failed to update payment option for record ${dbId}`)
		}
	}

	static async markCompleted(
		dbId: string,
		stripeSessionId?: string,
	): Promise<CheckoutSession | null> {
		try {
			return await prisma.checkoutSession.update({
				where: {
					id: dbId,
				},
				data: {
					stripeSessionId: stripeSessionId,
					completed: true,
				},
			})
		} catch (error) {
			throw new Error('Failed to set checkout session to completed')
		}
	}

	static async findById(id: string | null): Promise<CheckoutSession | null> {
		if (!id) return null
		try {
			return await prisma.checkoutSession.findUnique({
				where: {
					id: id,
				},
			})
		} catch (error) {
			throw new Error('Failed to retrieve checkout session')
		}
	}

	static async findByEmail(email: string): Promise<CheckoutSession | null> {
		if (!email) throw new Error('Email is required to find a CheckoutSession')
		try {
			return await prisma.checkoutSession.findFirst({
				where: { email },
				orderBy: { createdAt: 'desc' },
			})
		} catch (error) {
			throw new Error(`Failed to retrieve checkout session for email: ${email}`)
		}
	}
}
