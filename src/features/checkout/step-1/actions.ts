'use server'

import { augmentError, withErrorHandler } from '@/util/errors'
import type { CheckoutState } from '@/features/checkout/checkout.types'
import { CheckoutSessionStore } from '@/lib/db/queries/checkout'
import {
	addProductToDeal,
	createDeal,
	createPerson,
	deleteDeal,
	fetchBeginnerProductByLocation,
	findCheckoutStartDeal,
	findPersonByEmail,
	updatePerson,
} from '@/lib/crm'
import { fetchNextTermYearSeason } from '@/lib/crm/product.actions'
import handleAuth from './handleAuth'

export const saveToDbAndPipedrive = withErrorHandler(
	async (
		user: any,
		formData: CheckoutState,
		dealId: number|false|undefined,
	): Promise<
		[string | undefined, number | null | undefined, number | false | undefined, any]
	> => {
		let personId: number | null | undefined
		let dbId: string | undefined
		let authUser: any

		console.log('Starting Step 1 checkout process:', {
			email: formData.email,
			firstName: formData.firstName,
			lastName: formData.lastName,
			classLocation: formData.classLocation,
			classLevel: formData.classLevel,
			existingDealId: dealId,
			hasUser: !!user
		})

		try {
			dbId = await saveToDb(formData)
			console.log('Saved checkout data to database:', {
				dbId: dbId,
				email: formData.email
			})

			personId = await savePersonToPipedrive(formData)
			console.log('Saved/updated person in Pipedrive:', {
				personId: personId,
				email: formData.email,
				firstName: formData.firstName,
				lastName: formData.lastName
			})

			if (personId) {
				if (!dealId) {
					dealId = await saveDealToPipedrive(personId, formData)
					console.log('Created new deal in Pipedrive:', {
						dealId: dealId,
						personId: personId,
						title: `${formData.firstName} ${formData.lastName} enrolment`
					})
				} else {
					console.log('Using existing deal:', {
						dealId: dealId,
						personId: personId
					})
				}

				authUser = await handleAuth(user, formData, personId)
				console.log('Authentication process completed:', {
					hasAuthUser: !!authUser,
					success: authUser?.success,
					error: authUser?.error
				})
			}

			if (personId && dealId && formData.classLocation && formData.classLevel == '1') {
				await attachProductToDeal(dealId, formData)
				console.log('Attached beginner product to deal:', {
					dealId: dealId,
					classLocation: formData.classLocation,
					classLevel: formData.classLevel
				})
			}

			console.log('Step 1 checkout process completed successfully:', {
				dbId: dbId,
				personId: personId,
				dealId: dealId,
				hasAuthUser: !!authUser
			})

			return [dbId, personId, dealId, authUser]
		} catch (error) {
			console.error('Error processing Step 1 form submission:', {
				error: error,
				formData: {
					email: formData.email,
					firstName: formData.firstName,
					lastName: formData.lastName,
					classLocation: formData.classLocation
				},
				progress: {
					dbId: dbId,
					personId: personId,
					dealId: dealId
				}
			})
			throw augmentError(error, {
				functionName: 'Step1.saveToDbAndPipedrive',
				params: { formData },
				vars: {
					formData,
					dbId,
					personId,
					dealId,
				},
				apiResponses: {
					'CheckoutSessionStore.create': dbId,
				},
			})
		}
	},
	'Step1',
)

const saveToDb = async (formData: CheckoutState) => {
	return await CheckoutSessionStore.create(formData)
}

const savePersonToPipedrive = async (formData: CheckoutState) => {
	const existingPerson = await findPersonByEmail(formData?.email)

	let personId: null | number | undefined

	if (existingPerson && existingPerson.id) {
		personId = existingPerson.id

		const updateResult = await updatePerson({
			...formData,
			personId: personId,
		})
		
		if (!updateResult) {
			console.warn(`Failed to update person ${personId} in Pipedrive, but continuing with checkout process`)
		}
	} else {
		personId = await createPerson(formData)
	}

	return personId
}

const saveDealToPipedrive = async (
	personId: number,
	formData: CheckoutState,
) => {
	const existingDeal = await findCheckoutStartDeal(personId)

	if (existingDeal && existingDeal.id) {
		await deleteDeal(existingDeal.id)
	}

	const [season, year] = await fetchNextTermYearSeason(formData.classLocation)

	return await createDeal({
		personId: personId,
		title: `${formData.firstName} ${formData.lastName} enrolment`,
		checkoutStatus: 'Started',
		termYear: year,
		season: season,
		hearAboutUs: formData.hearAboutUs,
		hearAboutUsOther: formData.hearAboutUsOther,
	})
}

const attachProductToDeal = async (dealId: number, formData: CheckoutState) => {
	const product = await fetchBeginnerProductByLocation(formData.classLocation)

	// (TODO: Add product to deal only if beginner)
	if (product?.id && product.priceFull) {
		await addProductToDeal(dealId, product.id, product.priceFull)
	}
}
