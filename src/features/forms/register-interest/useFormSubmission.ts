import { useState } from 'react'
import { saveNewFormSubmission } from './form-interest.actions'
import { Logger } from '@/util/logger'

export const useFormSubmission = () => {
	const [isLoading, setIsLoading] = useState(false)
	const [showSuccess, setShowSuccess] = useState(false)
	const [errorMsg, setErrorMsg] = useState<string | null>(null)
	const errorMsgGeneral = 'An error occurred. Please try again.'

	const onSubmit = async (formData: any) => {
		setIsLoading(true)
		setErrorMsg(null)
		setShowSuccess(false)

		try {
			const result = await saveNewFormSubmission(formData)
			if ('error' in result && result.error) {
				setErrorMsg(result.message || errorMsgGeneral)
				setIsLoading(false)
				return
			} else if (Array.isArray(result)) {
				const [personId, dealId] = result
				if (personId && dealId) {
					setShowSuccess(true)
				} else {
					Logger.error(
						'Form submission succeeded but did not return a valid response.',
					)
					setErrorMsg(errorMsgGeneral)
					setIsLoading(false)
					throw new Error(errorMsgGeneral)
				}
			}
		} catch (error) {
			Logger.error('Error during form submission:', error)
			setErrorMsg(errorMsgGeneral)
			setIsLoading(false)
		}
	}

	return { isLoading, showSuccess, errorMsg, onSubmit }
}
