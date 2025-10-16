'use server'

import { clientConfig } from './client'
import { DealsApi } from 'pipedrive'
import type {
	DealsApiAddDealRequest,
	DealsApiUpdateDealRequest,
	DealResponse200,
	UpdatePersonResponse200,
	AddDealRequest,
	UpdateDealRequest,
	SearchDealsResponse200,
	DealsApiSearchDealsRequest,
} from 'pipedrive'
import { DealFields } from './deal.fields'
import { fetchPersonDeals } from './person.actions'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'

export interface CreateDealCrmRequest {
	title: string
	[key: string]: any
}

export interface UpdateDealCrmRequest {
	dealId: number
	[key: string]: any
}

export const createDeal = async (data: CreateDealCrmRequest) => {
	const dealApi = new DealsApi(clientConfig)
	if (!dealApi || !data.title) return false

	const apiRequestData = formatRequestData(data) as AddDealRequest
	const apiRequest: DealsApiAddDealRequest = {
		AddDealRequest: apiRequestData,
	}
	try {
		const response: DealResponse200 = await dealApi.addDeal(apiRequest)
		if (response.success && response.data) {
			const dealId = response.data?.id
			return dealId
		}
	} catch (error) {
		console.error('Error saving deal:', error)
		return false
	}
}

export const findCheckoutStartDeal = async (personId: number) => {
	if (!personId) return null
	const dealApi = new DealsApi(clientConfig)
	const response: SearchDealsResponse200 = await dealApi.searchDeals({
		person_id: personId,
		status: 'open',
		term: 'Started',
		fields: 'custom_fields',
		exact_match: true,
		limit: 1,
	})
	const records = response.data?.items
	const deal = records && records.length > 0 ? records[0].item : null
	return deal
}

export const findRenewalDeal = async (personId: number) => {
	try {
		if (!personId) throw new Error('Person ID not provided')
		const pipelineId = Number(process.env.CRM_PIPELINE_ID_RENEWALS)
		if (isNaN(pipelineId))
			throw new Error('Could not retrieve env var CRM_PIPELINE_ID_RENEWALS')

		const deals = await fetchPersonDeals({
			personId: personId,
			status: 'open',
			limit: 1,
			pipelineId: pipelineId,
		})
		if (deals && deals.length > 0) {
			return deals[0]
		} else {
			return []
		}
	} catch (error) {
		Logger.error('Failed to fetch renewal deal', error)
		return []
	}
}

export const deleteDeal = async (dealId: number) => {
	if (!dealId) return null
	const dealApi = new DealsApi(clientConfig)
	await dealApi.deleteDeal({
		id: dealId,
	})
}

export const updateCheckoutDealToCompleted = async (
	dealId: number,
	beginner: boolean,
	deposit?: boolean,
	instalments?: boolean,
): Promise<DealResponse200 | null> => {
	if (!dealId) return null
	const dealApi = new DealsApi(clientConfig)
	const boolToStr = (val: boolean | undefined) =>
		val === true ? 'Yes' : val === false ? 'No' : '-'
	const query = {
		id: dealId,
		UpdateDealRequest: {
			[DealFields.fields.checkoutStatus]: 'Completed',
			[DealFields.fields.beginner]: beginner ? 'Yes' : 'No',
			[DealFields.fields.deposit]: boolToStr(deposit),
			[DealFields.fields.instalments]: boolToStr(instalments),
		},
	}
	return await dealApi.updateDeal(query)
}

export const updateInstalmentDealToPaymentReceived = async (
	dealId: number,
): Promise<DealResponse200 | null> => {
	if (!dealId) return null
	const dealApi = new DealsApi(clientConfig)
	const query = {
		id: dealId,
		UpdateDealRequest: {
			[DealFields.fields.instalmentPaymentReceived]: 'Yes',
		},
	}
	return await dealApi.updateDeal(query)
}

const formatRequestData = (
	data: CreateDealCrmRequest | UpdateDealCrmRequest,
): AddDealRequest | UpdateDealRequest => {
	const customFieldApiKeys: Record<string, string | null> = {}
	const validKeys = Object.keys(DealFields.fields) as Array<
		keyof typeof DealFields.fields
	>
	validKeys.forEach((key) => {
		if (key in data) {
			const apiKey = DealFields.getFieldApiKey(key)
			if (apiKey) customFieldApiKeys[key] = apiKey
		}
	})
	let titlePrefix = process.env.NODE_ENV !== 'production' ? '(Test) ' : ''

	const result: AddDealRequest | UpdateDealRequest = {}
	if (data.title) {
		result.title = `${titlePrefix}${data.title}`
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

export const addProductToDeal = async (
	dealId: number,
	productId: number,
	productPrice: number,
) => {
	if (!dealId || !productId || !productPrice) return null
	const dealApi = new DealsApi(clientConfig)
	const response = dealApi.addDealProduct({
		id: dealId,
		AddDealProductRequest: {
			product_id: productId,
			item_price: productPrice,
			quantity: 1,
		},
	})
}

export const markDealAsWon = async (id: number) => {
	if (!id) return null
	const dealsApi = new DealsApi(clientConfig)
	const response: DealResponse200 = await dealsApi.updateDeal({
		id,
		UpdateDealRequest: {
			status: "won"
		}
	})

	return response.data
}