import 'little-state-machine'

import type { CheckoutSession } from '@prisma/client'

export interface CheckoutState {
	dbId: string
	personId: number
	dealId: number
	productId: number | null
	renewProductId: number
	firstName: string
	lastName: string
	email: string
	emailConfirm: string
	telephone: string
	dateOfBirth: string | null
	address: string
	postcode: string
	classLocation: string
	classLevel: string
	hearAboutUs: string
	hearAboutUsOther: string
	newsletter: string
	terms: boolean
	experienceLevel: string
	experienceInfo: string
	spotlightUrl: string
	english: string
	disabilities: string
	gender: string
	genderInfo: string
	criminalRecord: string
	addedInfo: string
	joinReasons: string
	termStatus: number | null
	termTitle: string
	termStartDate: string
	termPriceFull: number
	termPriceDeposit: number
	termPriceRemaining: number
	termPriceInstalment: number
	termPriceFullFormatted: string
	termPriceDepositFormatted: string
	termPriceRemainingFormatted: string
	termPriceInstalmentFormatted: string
	termFullPaymentNow: boolean
	termBalanceDueDate: string
	termNextPayment: string
	termDepositOption: boolean
	paymentOption: string
	instalmentTwoDate: string
	instalmentThreeDate: string
	recaptcha: string
	password: string
	passwordConfirm: string
}

export type CompletedCheckoutSession = CheckoutState & {
	db: CheckoutSession
	stripe: {
		sessionId: string | null
		customerId: string | null
		subscriptionId: string | null
		paidFormatted: string
		paymentDate: Date
		paymentCurrency: string
		isSubscription: boolean
		dashboardPaymentUrl: string | null
	}
}

declare module 'little-state-machine' {
	interface GlobalState {
		Checkout: CheckoutState
	}
}
