import { getClientIp } from '@/util/ip'
import { RateLimitStore } from '@/lib/db/queries/rate-limit'

export const rateLimiter = async (): Promise<boolean> => {
	try {
		const MAX_REQUESTS = 5
		const RATE_LIMIT_WINDOW_SECONDS = 300

		const ipAddress = getClientIp()
		if (!ipAddress) return false

		const isAllowed = await RateLimitStore.checkRateLimit(
			ipAddress,
			MAX_REQUESTS,
			RATE_LIMIT_WINDOW_SECONDS,
		)

		return isAllowed
	} catch (error) {
		return false
	}
}
