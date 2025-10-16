'use server'

import type { FormInterestState } from './form-interest.types'
import {
	findPersonByEmail,
	createPerson,
	createDeal,
	updatePerson,
} from '@/lib/crm'
import type { CreatePersonCrmRequest } from '@/lib/crm'
import { FormSubmissionStore } from '@/lib/db'
import { DealFields } from '@/lib/crm/deal.fields'
import { postToZapierWebhook } from '@/lib/zapier/zapier.actions'
import { Logger } from '@/util/logger'
import { rateLimiter } from '@/lib/ratelimit'

/**
 * Handles saving a new form submission by either updating an existing person in the CRM
 * or creating a new one. It also creates a new deal associated with that person.
 *
 * @param formState - The state of the form submission containing user input.
 * @returns Either an array with the person ID and deal ID, or an error object.
 */
export const saveNewFormSubmission = async (
	formState: FormInterestState,
): Promise<
	| [number | null | undefined, string | number | false | undefined]
	| { error: boolean; message: string }
> => {
	const isAllowed = await rateLimiter()
	if (!isAllowed) {
		return {
			error: true,
			message: 'Too many requests. Please try again later.',
		}
	}

	let personId: number | null | undefined = null,
		dealId: number | false | undefined = false
	try {
		// Save form submission to database
		FormSubmissionStore.create('RegisterInterest', formState).catch((error) => {
			Logger.error('Failed to save form submission to the database', error)
		})

		// Attempt to find an existing person in the CRM by their email
		const existingPerson = await findPersonByEmail(formState.email)
		if (existingPerson && existingPerson.id) {
			// Existing person
			personId = existingPerson.id
			await updatePerson({
				...formState,
				personId: personId,
			})
		} else {
			// New person
			personId = await createPerson(formState as CreatePersonCrmRequest)
		}

		if (personId) {
			// Create new deal
			dealId = await createDeal({
				...formState,
				personId: personId,
				title: `${formState.firstName} ${formState.lastName} interest`,
				[DealFields.fields.comments]: formState.comments,
				interestForm: 'Yes',
			})
		}
	} catch (error) {
		Logger.error('Error processing register form submission', error)
	}
	try {
		await triggerConfirmationEmail(
			formState.email,
			formState.firstName,
			formState.lastName,
		)
	} catch (error) {
		Logger.error('Error triggering register form confirmation email', error)
		return {
			error: true,
			message:
				'An error occurred while processing your submission. Please try again.',
		}
	}
	return [personId, dealId]
}

const triggerConfirmationEmail = async (
	email: string,
	firstName: string,
	lastName: string,
) => {
	await postToZapierWebhook({
		endpoint: 'INTEREST_FORM_SUBMITTED',
		data: {
			'Email Address': email,
			'First Name': firstName,
			'Last Name': lastName,
		},
	})
}
