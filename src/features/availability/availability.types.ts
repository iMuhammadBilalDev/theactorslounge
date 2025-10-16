import type { DateValue } from '@internationalized/date'

export interface TermDetails {
	status: TermStatus
	season: string
	classLocation: string
	year: number
	startDate: DateValue | string | null
	fullPaymentNow: boolean
	priceDeposit: number
	priceDepositFormatted: string
	priceRemaining: number
	priceRemainingFormatted: string
	priceFull: number
	priceFullFormatted: string
	priceInstalment: number
	priceInstalmentFormatted: string
	balanceDueDate: DateValue | string | null
}

export enum TermStatus {
	Full = 0,
	Limited = 1,
	OK = 2,
	Closed = -1,
}
