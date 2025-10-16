import { parseDate } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'

interface ProductField {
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

interface Product {
	id: number
	name: string
	code: string
	[key: string]: any
}

export class ProductModel {
	public id: number
	name: string
	code: string
	location!: string
	level!: number
	season!: string
	startDate!: DateValue
	maxStudents!: number
	placesTaken!: number
	placesLeft!: number
	depositsUntil!: DateValue
	balanceDue!: DateValue
	closed!: boolean | null
	priceFull!: number
	priceDeposit!: number
	priceRemaining!: number
	priceInstalment!: number;

	[key: string]: any

	private customFieldDef: CustomFieldDef[] = [
		{ label: 'Location', key: 'location' },
		{ label: 'Level', key: 'level' },
		{ label: 'Season', key: 'season' },
		{ label: 'Start Date w/c', key: 'startDate', date: true },
		{ label: 'Max. Students', key: 'maxStudents' },
		{ label: 'Deposits Until', key: 'depositsUntil', date: true },
		{ label: 'Remaining Balance Due', key: 'balanceDue', date: true },
		{ label: 'Closed', key: 'closed' },
		{ label: 'Deposit', key: 'priceDeposit' },
		{ label: 'Remaining Balance', key: 'priceRemaining' },
		{ label: 'Instalment', key: 'priceInstalment' },
	]

	constructor(productData: Product, fields: ProductField[]) {
		this.id = productData.id
		this.name = productData.name
		this.code = productData.code
		this.priceFull = productData.prices[0].price

		const customFields = this.getCustomFields(fields)
		this.assignCustomFields(productData, customFields)
	}

	private getCustomFields(fields: ProductField[]) {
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
		productData: Product,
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
						(option) => option.id.toString() === productData[field.key],
					)
					fieldValue = option ? option.label : productData[field.key]
				} else {
					fieldValue = productData[field.key]
				}
				this.assignFieldValue(field.name, fieldValue)
			}
		})
	}

	private assignFieldValue(fieldName: string, fieldValue: any) {
		try {
			const dateObj: DateValue = parseDate(fieldValue)
			this[fieldName] = dateObj
		} catch {
			if (!isNaN(Number(fieldValue))) fieldValue = Number(fieldValue)
			this[fieldName] = fieldValue
		}
	}
}
