import { ProductModel } from '@/lib/crm'
import { today } from '@internationalized/date'
import { formatPrice } from '@/util/price'
import { format as formatDate } from 'date-fns'
import type { TermDetails } from '@/features/availability'
import { TermStatus } from '@/features/availability'
import type { DateValue } from '@internationalized/date'

export interface AvailabilityResultViewModel {
	termBeginner: TermDetails | null
	termNonBeginner: TermDetails | null
}

export class AvailabilityResultModel {
	termBeginner: TermDetails | null
	termNonBeginner: TermDetails | null

	constructor(products: ProductModel[]) {
		this.termBeginner = this.createTermBeginner(products) ?? null
		this.termNonBeginner = this.createTermNonBeginner(products) ?? null
	}

	private createTermBeginner(products: ProductModel[]): TermDetails | null {
		const prodBeginner = products.find((prod) => prod.level === 1)
		if (!prodBeginner) return null
		return this.createTerm(prodBeginner)
	}

	private createTermNonBeginner(products: ProductModel[]): TermDetails | null {
		const prods = products.filter((prod) => prod.level > 1)
		if (!prods || prods.length === 0 || !prods[0]) return null
		let placesLeftTotal = 0
		for (const prod of prods) {
			placesLeftTotal += prod.placesLeft
		}
		const term = this.createTerm({
			...prods[0],
			placesLeft: placesLeftTotal,
		} as ProductModel)
		return term
	}

	private createTerm(product: ProductModel): TermDetails | null {
		if (product) {
			let status = TermStatus.OK
			if (product.closed) {
				// TODO: confirm if this is still used
				status = TermStatus.Full
			} else {
				if (product.placesLeft <= 0) {
					status = TermStatus.Full
				} else if (product.placesLeft <= 3) {
					status = TermStatus.Limited
				}
			}
			const termDetails: TermDetails = {
				status: status,
				classLocation: product.location || '',
				season: product.season || '',
				year: product.startDate.year,
				startDate: product.startDate,
				fullPaymentNow: product.depositsUntil
					? !(today('Europe/London')?.compare(product.depositsUntil) < 0)
					: true,
				priceDeposit: product.priceDeposit,
				priceDepositFormatted: formatPrice(product.priceDeposit),
				priceRemaining: product.priceRemaining,
				priceRemainingFormatted: formatPrice(product.priceRemaining),
				priceFull: product.priceFull,
				priceFullFormatted: formatPrice(product.priceFull),
				priceInstalment: product.priceInstalment,
				priceInstalmentFormatted: formatPrice(product.priceInstalment),
				balanceDueDate: product.balanceDue,
			}
			return termDetails
		}
		return null
	}

	private formatDate(date: DateValue | null): string | null {
		if (date) {
			return formatDate(date.toDate('Europe/London'), 'do MMMM yyyy')
		}
		return null
	}

	toViewModel(): AvailabilityResultViewModel {
		const formatTerm = (term: TermDetails | null): TermDetails | null => {
			if (!term) return null
			return {
				...term,
				status: term.status,
				startDate: this.formatDate(term.startDate as DateValue) ?? null,
				season: term.season || '',
				classLocation: term.classLocation || '',
				year: term.year,
				fullPaymentNow: term.fullPaymentNow,
				priceDeposit: term.priceDeposit,
				priceDepositFormatted: term.priceDepositFormatted,
				priceRemaining: term.priceRemaining,
				priceRemainingFormatted: term.priceRemainingFormatted,
				priceFull: term.priceFull,
				priceFullFormatted: term.priceFullFormatted,
				balanceDueDate:
					this.formatDate(term.balanceDueDate as DateValue) ?? null,
			}
		}

		return {
			termBeginner: formatTerm(this.termBeginner),
			termNonBeginner: formatTerm(this.termNonBeginner),
		}
	}
}
