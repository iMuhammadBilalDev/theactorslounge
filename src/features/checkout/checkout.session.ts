import { GlobalState } from 'little-state-machine'
import type { CheckoutState } from './checkout.types'

export function updateAction(
	state: GlobalState,
	payload: CheckoutState,
): GlobalState {
	return {
		Checkout: {
			...state.Checkout,
			...payload,
		},
	}
}

export const initialCheckoutState: GlobalState = {
	Checkout: {
		dbId: '',
		personId: 0,
		dealId: 0,
		productId: null,
		renewProductId: 0,
		firstName: '',
		lastName: '',
		email: '',
		emailConfirm: '',
		telephone: '',
		dateOfBirth: null,
		address: '',
		postcode: '',
		classLocation: '',
		hearAboutUs: '',
		hearAboutUsOther: '',
		newsletter: 'Yes',
		terms: false,
		experienceLevel: '',
		experienceInfo: '',
		spotlightUrl: '',
		english: '',
		disabilities: '',
		gender: '',
		genderInfo: '',
		criminalRecord: '',
		addedInfo: '',
		joinReasons: '',
		paymentOption: 'full',
		instalmentTwoDate: '',
		instalmentThreeDate: '',
		termStatus: null,
		termTitle: '',
		termStartDate: '',
		termPriceFull: 0,
		termPriceFullFormatted: '',
		termPriceDeposit: 0,
		termPriceDepositFormatted: '',
		termPriceRemaining: 0,
		termPriceRemainingFormatted: '',
		termPriceInstalment: 0,
		termPriceInstalmentFormatted: '',
		termFullPaymentNow: false,
		termBalanceDueDate: '',
		termNextPayment: '',
		termDepositOption: false,
		recaptcha: '',
		password: '',
		passwordConfirm: '',
		classLevel: '1',
	},
}

export const isCheckoutStateEmpty = (
	checkoutState: GlobalState['Checkout'],
): boolean => {
	const initialState = initialCheckoutState.Checkout

	for (const key in initialState) {
		if (
			initialState[key as keyof GlobalState['Checkout']] !==
			checkoutState[key as keyof GlobalState['Checkout']]
		) {
			return false
		}
	}

	return true
}
