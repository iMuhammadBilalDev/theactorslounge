import { parseDate } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'

interface DealField {
	id: number
	key: string
	name: string
	edit_flag: boolean
	options?: { id: number; label: string }[]
}

interface CustomFieldDef {
	label: string
	key: string
	date?: boolean
}

interface Deal {
	id: number
	name: string
	[key: string]: any
}

export class DealModel {
	id: number;
	[key: string]: any

	private customFieldDef: CustomFieldDef[] = [
		{ label: 'Term Year', key: 'termYear' },
	]

	constructor(dealData: Deal, fields: DealField[]) {
		this.id = dealData.id
		const customFields = this.getCustomFields(fields)
		this.assignCustomFields(dealData, customFields)
	}

	private getCustomFields(fields: DealField[]) {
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
		dealData: Deal,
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
						(option) => option.id.toString() === dealData[field.key],
					)
					fieldValue = option ? option.label : dealData[field.key]
				} else {
					fieldValue = dealData[field.key]
				}
				this.assignFieldValue(field.name, fieldValue)
			}
		})
	}

	private assignFieldValue(fieldName: string, fieldValue: any) {
		if (fieldName && (fieldValue || fieldValue === 0)) {
			try {
				const dateObj: DateValue = parseDate(fieldValue)
				this[fieldName] = dateObj
			} catch {
				if (!isNaN(Number(fieldValue))) fieldValue = Number(fieldValue)
				this[fieldName] = fieldValue
			}
		}
	}
}
