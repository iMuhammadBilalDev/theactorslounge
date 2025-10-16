import { prisma } from '@/lib/db'
import type { RateLimit } from '@/lib/db'
import { Logger } from '@/util/logger'

export class RateLimitStore {
	static async getRateLimit(key: string): Promise<RateLimit | null> {
		try {
			return await prisma.rateLimit.findUnique({
				where: { key },
			})
		} catch (error) {
			Logger.error('Error fetching rate limit data:', error as string)
			throw new Error('Failed to get rate limit')
		}
	}

	static async updateOrInsertRateLimit(
		key: string,
		maxRequests: number = 10,
		windowSeconds: number = 60,
	): Promise<RateLimit> {
		try {
			const now = new Date()
			const windowStart = new Date(now.getTime() - windowSeconds * 1000)

			// Fetch existing rate limit or prepare for insert if not found
			const existing = await this.getRateLimit(key)

			if (!existing || (existing && existing.lastRequest < windowStart)) {
				// If no record or record is outside the time window, start fresh
				return await prisma.rateLimit.upsert({
					where: { key },
					update: {
						count: 1,
						lastRequest: now,
					},
					create: {
						key,
						count: 1,
						lastRequest: now,
					},
				})
			} else {
				// Increment count for existing record within time window
				const updated = await prisma.rateLimit.update({
					where: { key },
					data: {
						count: {
							increment: 1,
						},
						lastRequest: now,
					},
				})
				if (updated.count > maxRequests) {
					throw new Error('Rate limit exceeded')
				}
				return updated
			}
		} catch (error) {
			Logger.error('Error updating or inserting rate limit:', error as string)
			throw new Error('Failed to update or insert rate limit')
		}
	}

	static async resetRateLimit(key: string): Promise<void> {
		try {
			await prisma.rateLimit.update({
				where: { key },
				data: {
					count: 0,
					lastRequest: new Date(),
				},
			})
		} catch (error) {
			Logger.error('Error resetting rate limit:', error as string)
			throw new Error('Failed to reset rate limit')
		}
	}

	static async checkRateLimit(
		key: string,
		maxRequests: number,
		windowSeconds: number,
	): Promise<boolean> {
		try {
			const rateLimit = await this.updateOrInsertRateLimit(
				key,
				maxRequests,
				windowSeconds,
			)
			return rateLimit.count <= maxRequests
		} catch (error) {
			if ((error as Error).message === 'Rate limit exceeded') {
				return false
			}
			throw error
		}
	}
}
