import { useRef, useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'

export const useReCAPTCHA = () => {
	const recaptchaRef = useRef<ReCAPTCHA>(null)
	const [recaptchaError, setRecaptchaError] = useState<string | null>(null)

	const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
	if (!siteKey) {
		console.error('Missing ReCAPTCHA key')
	}

	const executeReCAPTCHA = async (): Promise<string | null> => {
		try {
			setRecaptchaError(null)
			const token = await recaptchaRef.current?.executeAsync()
			if (!token) {
				throw new Error('ReCAPTCHA token is null')
			}
			return token
		} catch (error) {
			setRecaptchaError('reCAPTCHA verification failed. Please try again.')
			console.error('ReCAPTCHA Error:', error)
			return null
		} finally {
			recaptchaRef.current?.reset()
		}
	}

	const ReCAPTCHAComponent = siteKey ? (
		<ReCAPTCHA ref={recaptchaRef} size="invisible" sitekey={siteKey} />
	) : null

	return {
		executeReCAPTCHA,
		recaptchaError,
		ReCAPTCHAComponent,
	}
}
