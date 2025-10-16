import { augmentError } from '@/util/errors'

interface postToZapierWebhookProps {
	endpoint:
		| 'REMAINING_BALANCE_REMINDER'
		| 'INTEREST_FORM_SUBMITTED'
		| 'NON_BEGINNER_CHECKOUT'
	data: Record<string, string>
}

export const postToZapierWebhook = async ({
	endpoint,
	data,
}: postToZapierWebhookProps) => {
	let url: string | undefined
	try {
		url = process.env[`ZAPIER_WEBHOOK_${endpoint}`]
		if (!url) {
			throw new Error(
				'Could not retrieve Zapier webhook URL from environment variables',
			)
		}
		await fetch(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(data),
		})
	} catch (error) {
		throw augmentError(error, {
			context: { 'Zapier Post Data': data },
			extra: { functionName: 'postToZapierWebhook', endpoint, url },
		})
	}
}
