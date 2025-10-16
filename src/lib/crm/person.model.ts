import { parseDate } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'

interface PersonField {
	id: number
	key: string
	name: string
	edit_flag: boolean
	options?: { id: number; label: string }[]
}

interface CustomFieldDef {
	label: string
	key: string
	apiKey: string | null
	date?: boolean
}

export interface Person {
	id: number
	name: string
	[key: string]: any
}

export class PersonModel {
	id: number;
	[key: string]: any

	private customFieldDef: CustomFieldDef[] = [
		{ label: 'Class Locations', key: 'location', apiKey: null },
		{ label: 'Availability', key: 'availability', apiKey: null },
		{ label: 'Status', key: 'status', apiKey: null },
		{ label: 'Gender', key: 'gender', apiKey: null },
		{ label: 'Gender Information', key: 'genderInfo', apiKey: null },
		{ label: 'Date of Birth', key: 'dateOfBirth', apiKey: null },
		{ label: 'Date Joined', key: 'dateJoined', apiKey: null },
	]

	constructor(personData: Person, fields: PersonField[]) {
		this.id = personData.id
		const customFields = this.getCustomFields(fields)
		this.assignCustomFields(personData, customFields)
	}

	private getCustomFields(fields: PersonField[]) {
		return fields
			.filter((field) => field.edit_flag)
			.map((field) => ({
				key: field.key,
				name: this.customFieldDef.find(
					(ref: CustomFieldDef) => field.name === ref.label,
				)?.key,
				options: field.options || null,
			}))
			.filter((f) => f.name)
	}

	private assignCustomFields(
		personData: Person,
		customFields: {
			key: string
			name: string | undefined
			options: { id: number; label: string }[] | null
		}[],
	) {
		customFields.forEach((field) => {
			if (field.name && field.key) {
				let fieldValue
				if (field.options) {
					const option = field.options.find(
						(option) => option.id.toString() === personData[field.key],
					)
					fieldValue = option ? option.label : personData[field.key]
				} else {
					fieldValue = personData[field.key]
				}
				this.assignFieldValue(field.name, fieldValue, field.key)
			}
		})
	}

	private assignFieldValue(
		fieldName: string,
		fieldValue: any,
		fieldApiKey: string,
	) {
		if (fieldName && (fieldValue || fieldValue === 0) && fieldApiKey) {
			try {
				const dateObj: DateValue = parseDate(fieldValue)
				this[fieldName] = dateObj
			} catch {
				if (!isNaN(Number(fieldValue))) fieldValue = Number(fieldValue)
				this[fieldName] = fieldValue
			}
			fieldApiKey
		}
	}

	private setFieldApiKey(key: string, apiKeyValue: string) {
		if (key && apiKeyValue) {
			const field = this.customFieldDef.find((field) => field.key === key)
			if (field) {
				field.apiKey = apiKeyValue
			} else {
				console.error(`Field with key '${key}' not found.`)
			}
		}
	}
}
