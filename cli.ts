import {
	Configuration,
	PersonFieldsApi,
	DealFieldsApi,
	ProductFieldsApi,
} from 'pipedrive'
import type { FieldsResponse200 } from 'pipedrive'
import dotenv from 'dotenv'

dotenv.config()

const clientConfig = new Configuration({
	apiKey: process.env.PIPEDRIVE_ACCESS_TOKEN,
})

const printCrmFields = async () => {
	const personFields = await fetchPersonFields()
	if (personFields) {
		console.log('--- PERSON FIELDS ---')
		console.log(JSON.stringify(personFields, null, 2))
	}
	const dealFields = await fetchDealFields()
	if (dealFields) {
		console.log('--- DEAL FIELDS ---')
		console.log(JSON.stringify(dealFields, null, 2))
	}
	const productFields = await fetchProductFields()
	if (productFields) {
		console.log('--- PRODUCT FIELDS ---')
		console.log(JSON.stringify(productFields, null, 2))
	}
}

const fetchPersonFields = async () => {
	try {
		const api = new PersonFieldsApi(clientConfig)
		const response: FieldsResponse200 = await api.getPersonFields()
		if (response.success && response.data) {
			return stripUnwantedFieldProps(response.data)
		}
	} catch (error) {
		console.error('Error fetching person fields:', error)
	}
	return null
}

const fetchDealFields = async () => {
	try {
		const api = new DealFieldsApi(clientConfig)
		const response = await api.getDealFields()
		if (response.success && response.data) {
			return stripUnwantedFieldProps(response.data)
		}
	} catch (error) {
		console.error('Error fetching deal fields:', error)
	}
	return null
}

const fetchProductFields = async () => {
	try {
		const api = new ProductFieldsApi(clientConfig)
		const response = await api.getProductFields()
		if (response.success && response.data) {
			return stripUnwantedFieldProps(response.data)
		}
	} catch (error) {
		console.error('Error fetching person fields:', error)
	}
	return null
}

interface Field {
	id: string
	key: string
	name: string
	edit_flag: boolean // Signifies custom field when true
}

const stripUnwantedFieldProps = (fields: any[]): Field[] => {
	return fields.map((field) => ({
		id: field.id,
		key: field.key,
		name: field.name,
		edit_flag: field.edit_flag,
	}))
}

printCrmFields()
