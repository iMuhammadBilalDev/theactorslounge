'use server'

import { clientConfig } from './client'
import { PersonsApi, PersonFieldsApi, GetPersonResponse200, DealsApi } from 'pipedrive'
import type {
	AddPersonRequest,
	AddPersonResponse200,
	FieldsResponse200,
	PersonsApiAddPersonRequest,
	PersonsApiGetPersonDealsRequest,
	GetAssociatedDealsResponse200,
	PersonsApiUpdatePersonRequest,
	SearchPersonsResponse200,
	UpdatePersonRequest,
	ListProductsResponse200,
} from 'pipedrive'
import { PersonFields } from './person.fields'

export interface CreatePersonCrmRequest {
	firstName: string
	lastName: string
	[key: string]: any
}

export interface UpdatePersonCrmRequest {
	personId: number
	[key: string]: any
}

export const createPerson = async (data: CreatePersonCrmRequest) => {
	const personApi = new PersonsApi(clientConfig)
	if (!personApi || !data.firstName || !data.lastName || !data?.email) return null

	const apiRequestData = formatRequestData(data) as AddPersonRequest
	const apiRequest: PersonsApiAddPersonRequest = {
		AddPersonRequest: apiRequestData,
	}

	try {
		const response: AddPersonResponse200 = await personApi.addPerson(apiRequest)
		if (response.success && response.data) {
			const personId = response.data?.id
			return personId
		}
	} catch (error) {
		console.error('Error saving person:', error)
	}
	return null
}

export const updatePerson = async (data: UpdatePersonCrmRequest) => {
	const personApi = new PersonsApi(clientConfig)
	if (!personApi || !data.personId) return false

	const apiRequestData = formatRequestData(data) as UpdatePersonRequest

	// Skip update if no valid data to update
	if (Object.keys(apiRequestData).length === 0) {
		console.warn('No valid data to update for person', data.personId)
		return true
	}

	const apiRequest: PersonsApiUpdatePersonRequest = {
		id: data.personId,
		UpdatePersonRequest: apiRequestData,
	}

	try {
		const res = await personApi.updatePerson(apiRequest)
		if (res.success) {
			return true
		} else {
			console.error('Pipedrive API returned success: false', res)
			return false
		}
	} catch (error: any) {
		const details = (error?.body || error?.response?.body || error?.response?.data || error)
		console.error('Sent person params:', apiRequestData)
		console.error('Error updating person:', details)
		return false
	}
}

const formatRequestData = (
	data: CreatePersonCrmRequest | UpdatePersonCrmRequest,
): AddPersonRequest | UpdatePersonRequest => {
	const customFieldApiKeys: Record<string, string | null> = {}
	const validKeys = Object.keys(PersonFields.customFields) as Array<
		keyof typeof PersonFields.customFields
	>
	validKeys.forEach((key) => {
		if (key in data) {
			const apiKey = PersonFields.getFieldApiKey(key)
			if (apiKey) customFieldApiKeys[key] = apiKey
		}
	})

	let namePrefix = process.env.NODE_ENV !== 'production' ? '(Test) ' : ''

	const result: AddPersonRequest | UpdatePersonRequest = {}
	
	if (data.firstName && data.lastName) {
		result.name = `${namePrefix}${data.firstName} ${data.lastName}`
	}
	if (data.email) {
		result.email = [
			{
				value: data.email,
				primary: true,
				label: 'home',
			},
		]
	}
	if (data.telephone) {
		result.phone = [
			{
				value: data.telephone,
				primary: true,
				label: 'home',
			},
		]
	}

	Object.entries(customFieldApiKeys).forEach(
		([customField, customFieldKey]) => {
			if (customFieldKey && data[customField]) {
				;(result as any)[customFieldKey] = data[customField]
			}
		},
	)

	return result
}

export const findPersonByEmail = async (email: string) => {
	if (!email) return null
	const personApi = new PersonsApi(clientConfig)
	const response: SearchPersonsResponse200 = await personApi.searchPersons({
		term: email,
		fields: 'email',
		exact_match: true,
		limit: 1,
	})
	const records = response.data?.items
	const person = records && records.length > 0 ? records[0].item : null
	return person
}

export const findPersonById = async (id: number) => {
	if (!id) return null
	const personApi = new PersonsApi(clientConfig)
	const response: GetPersonResponse200 = await personApi.getPerson({ id })
	return response.data
}

export const fetchPersonFields = async () => {
	const fieldsApi = new PersonFieldsApi(clientConfig)
	const fieldsResponse: FieldsResponse200 = await fieldsApi.getPersonFields()
	if (fieldsResponse.success) {
		return fieldsResponse.data
	}
	return null
}

export const fetchPersonDeals = async ({
	personId,
	status,
	limit,
	pipelineId,
}: {
	personId: number
	status?: 'open' | 'won' | 'lost' | 'deleted' | 'all_not_deleted'
	limit?: number
	pipelineId?: number
}) => {
	if (!personId) {
		console.warn('No personId provided')
		return null
	}
	const personApi = new PersonsApi(clientConfig)
	const args: PersonsApiGetPersonDealsRequest = {
		id: personId,
		...(status && { status }),
	}
	const response: GetAssociatedDealsResponse200 =
		await personApi.getPersonDeals(args)

	if (!response.data || response.data?.length === 0) return null
	let deals = response.data

	if (pipelineId) {
		deals = deals.filter((d) => d.pipeline_id === pipelineId)
	}
	if (limit) {
		return deals.slice(0, limit)
	}
	return deals
}

export const getProductsAttachedToDeal = async (dealId: number) => {
	if (!dealId) return null
	const dealsApi = new DealsApi(clientConfig)
	const response: ListProductsResponse200 = await dealsApi.getDealProducts({ id: dealId })
	return response.data	
}