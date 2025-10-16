import { headers } from 'next/headers'

export function getClientIp(): string | null {
	const headersList = headers()
	const forwardedFor = headersList.get('x-forwarded-for')

	if (forwardedFor) {
		return forwardedFor.split(',')[0].trim()
	}

	return null
}
