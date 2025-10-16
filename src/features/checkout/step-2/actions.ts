'use server'

import { augmentError, withErrorHandler } from '@/util/errors'
import type { CheckoutState } from '@/features/checkout/checkout.types'
import { CheckoutSessionStore } from '@/lib/db/queries/checkout'
import { updateCheckoutDealToCompleted, updatePerson } from '@/lib/crm'
import { postToZapierWebhook } from '@/lib/zapier/zapier.actions'

export const saveToDbAndPipedrive = withErrorHandler(
	async (
		formData: CheckoutState,
		currentState: CheckoutState,
	) => {
		console.log('Starting Step 2 checkout process:', {
			email: formData.email,
			firstName: formData.firstName,
			lastName: formData.lastName,
			experienceLevel: formData.experienceLevel,
			personId: currentState.personId,
			productId: currentState.productId
		})

		try {
			if (!formData || !currentState || !currentState.personId) {
				console.warn('Step 2 validation failed - missing required data:', {
					hasFormData: !!formData,
					hasCurrentState: !!currentState,
					hasPersonId: !!currentState.personId
				})
				return false
			}

			await saveToDb(formData, currentState)
			console.log('Updated checkout data in database:', {
				personId: currentState.personId,
				email: formData.email,
				experienceLevel: formData.experienceLevel
			})

			await updatePersonInPipedrive(currentState.personId, formData)
			console.log('Updated person details in Pipedrive:', {
				personId: currentState.personId,
				firstName: formData.firstName,
				lastName: formData.lastName,
				experienceLevel: formData.experienceLevel
			})

			if (formData.experienceLevel === 'pro' && !currentState.productId) {
				console.log('Completing checkout early for pro user:', {
					experienceLevel: formData.experienceLevel,
					hasProductId: !!currentState.productId,
					dealId: currentState.dealId
				})
				await completeCheckoutEarly(currentState, formData)
				console.log('Early checkout completion successful for pro user')
			}

			console.log('Step 2 checkout process completed successfully')
		} catch (error) {
			console.error('Error processing Step 2 form submission:', {
				error: error,
				formData: {
					email: formData.email,
					firstName: formData.firstName,
					lastName: formData.lastName,
					experienceLevel: formData.experienceLevel
				},
				currentState: {
					personId: currentState.personId,
					productId: currentState.productId,
					dealId: currentState.dealId
				}
			})
			throw augmentError(error, {
				functionName: 'Step2.saveToDbAndPipedrive',
				params: { formData, currentState },
			})
		}
	},
	'Step2',
)

const saveToDb = async (
	formData: CheckoutState,
	currentState: CheckoutState,
) => {
	await CheckoutSessionStore.upsert({ ...currentState, ...formData })
}

const updatePersonInPipedrive = async (
	personId: number,
	formData: CheckoutState,
) => {
	const updateResult = await updatePerson({
		...formData,
		personId,
	})
	
	if (!updateResult) {
		console.warn(`Failed to update person ${personId} in Pipedrive, but continuing with checkout process`)
	}
}

const completeCheckoutEarly = async (
	currentState: CheckoutState,
	formInput: CheckoutState,
) => {
	await updateCheckoutDealToCompleted(
		currentState.dealId,
		formInput.experienceLevel === 'beginner',
	)

	// Comment this to run locally
	await postToZapierWebhook({
		endpoint: 'NON_BEGINNER_CHECKOUT',
		data: {
			'Email Address': currentState.email,
			'First Name': currentState.firstName,
			'Last Name': currentState.lastName,
		},
	})
}