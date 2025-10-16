'use client'

import React, { useState } from 'react'
import clsx from 'clsx'
import { RadioGroup } from '@nextui-org/radio'
import { RadioLarge } from '@/ui/radio-large'
import { Button } from '@nextui-org/button'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useStateMachine } from 'little-state-machine'
import { updateAction } from '../checkout.session'
import { useForm, Controller, SubmitHandler } from 'react-hook-form'
import type { CheckoutState } from '../checkout.types'
import { fetchStripeCheckoutUrl, recordPaymentOption } from '../checkout.actions'
import { Accordion, AccordionItem } from '@nextui-org/accordion'

interface CheckoutFormPaymentProps
	extends React.HTMLAttributes<HTMLFormElement> {
	onBack: () => void
	onNext: () => void
}

const CheckoutFormPayment = React.forwardRef<
	HTMLFormElement,
	CheckoutFormPaymentProps
>(({ className, onBack, onNext, ...props }, ref) => {
	const {
		control,
		handleSubmit,
		formState: { errors },
	} = useForm<CheckoutState>()
	const { actions, state } = useStateMachine({ updateAction })
	const [isLoading, setIsLoading] = useState(false)
	const [showInstalmentInfo, setShowInstalmentInfo] = useState(
		state.Checkout.paymentOption === 'instalments',
	)
	const [showDepositInfo, setShowDepositInfo] = useState(
		state.Checkout.paymentOption === 'deposit',
	)

	const onSubmit: SubmitHandler<CheckoutState> = async (formData) => {
		try {
			if (Object.keys(errors).length === 0) {
				console.log('Starting payment submission process', {
					paymentOption: formData.paymentOption,
					dbId: state.Checkout.dbId,
					email: state.Checkout.email,
					firstName: state.Checkout.firstName,
					lastName: state.Checkout.lastName
				})
				
				setIsLoading(true)
				actions.updateAction(formData)
				// (NOTE: Not updating db `formData` JSON field with selected payment option)
				await recordPaymentOption(state.Checkout.dbId, formData.paymentOption)
				console.log('Recorded payment option in database:', {
					paymentOption: formData.paymentOption,
					dbId: state.Checkout.dbId
				})
				
				console.log('Creating Stripe checkout session')
				const response = await fetchStripeCheckoutUrl({
					...state.Checkout,
					...formData,
				})
				if (response && response.url) {
					console.log('Stripe checkout session created successfully, redirecting to Stripe', {
						checkoutUrl: response.url
					})
					window.location.assign(response.url as string)
				} else {
					console.error('Failed to create Stripe checkout session - no URL returned')
				}
			} else {
				console.warn('Form validation errors present, cannot submit payment', {
					errors: Object.keys(errors)
				})
			}
		} catch (error) {
			console.error('Error in payment submission process:', error)
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<>
			<h1 className="mb-4 text-3xl">And finally...</h1>

			<form
				ref={ref}
				className={clsx('flex flex-col gap-x-4 py-4', className)}
				{...props}
				noValidate
				onSubmit={handleSubmit(onSubmit)}
			>
				<Controller
					name="paymentOption"
					control={control}
					rules={{ required: true }}
					defaultValue={
						state.Checkout.paymentOption ? state.Checkout.paymentOption : 'full'
					}
					render={({ field: { onChange, value } }) => (
						<RadioGroup
							label="Payment Options"
							classNames={{
								wrapper: 'flex flex-col gap-0',
								label: 'text-small text-default-600 text-left',
								base: 'mx-auto max-w-[360px]',
							}}
							isRequired
							onChange={onChange}
							onValueChange={(value) => {
								setShowInstalmentInfo(value === 'instalments')
								setShowDepositInfo(value === 'deposit')
							}}
							defaultValue={
								state.Checkout.paymentOption
									? state.Checkout.paymentOption
									: 'full'
							}
						>
							<RadioLarge
								description="Enrol today and guarantee your place"
								value="full"
								className="mb-4 min-w-80"
							>
								Pay in Full: {state.Checkout.termPriceFullFormatted.replace('.00', '')}
							</RadioLarge>
							<RadioLarge
								description="Split the fee in 3 equal instalments"
								value="instalments"
								className="mb-4 min-w-80"
							>
								Pay in Instalments: 3x{' '}
								{state.Checkout.termPriceInstalmentFormatted.replace('.00', '')}
							</RadioLarge>
							{state.Checkout.termPriceInstalmentFormatted &&
								state.Checkout.instalmentTwoDate &&
								state.Checkout.instalmentThreeDate && (
									<Accordion
										hideIndicator={true}
										selectedKeys={
											showInstalmentInfo && !showDepositInfo
												? ['instalmentInfo']
												: []
										}
										defaultExpandedKeys={
											showInstalmentInfo && !showDepositInfo
												? ['instalmentInfo']
												: []
										}
									>
										<AccordionItem
											key="instalmentInfo"
											classNames={{
												heading: 'hidden',
												content: 'p-0 mb-6',
											}}
										>
											<h2 className="mb-1 text-sm">Payment Schedule</h2>
											<dl className="mb-2 grid w-full grid-cols-[repeat(2,auto)] gap-x-4 text-sm">
												<dt className="min-w-28">Today</dt>
												<dd>{state.Checkout.termPriceInstalmentFormatted.replace('.00', '')}</dd>
												<dt>{state.Checkout.instalmentTwoDate}</dt>
												<dd>{state.Checkout.termPriceInstalmentFormatted.replace('.00', '')}</dd>
												<dt>{state.Checkout.instalmentThreeDate}</dt>
												<dd>{state.Checkout.termPriceInstalmentFormatted.replace('.00', '')}</dd>
											</dl>
											<p className="mb-2 max-w-96 text-xs">
												The second and third payments will be automatically
												collected using the card details provided for the first
												payment today.
											</p>
											<h2 className="mb-1 text-sm">Please Note</h2>
											<p className="max-w-96 text-xs mb-2">
												An additional administrative fee of £35 is applied to the instalment plan.
											</p>
											<p className="max-w-96 text-xs">
												By agreeing to this payment plan, you commit to paying
												all instalments in full regardless of course completion.
											</p>
										</AccordionItem>
									</Accordion>
								)}
							<RadioLarge
								description="Reserve your place for a short period"
								value="deposit"
								className="mb-4 min-w-80"
								isDisabled={state.Checkout.termFullPaymentNow}
							>
								Pay Deposit: {state.Checkout.termPriceDepositFormatted.replace('.00', '')}
							</RadioLarge>
							{state.Checkout.termFullPaymentNow && (
								<div>
									<h2 className="mb-0 text-sm">Deposit Option Not Available</h2>
									<p className="mb-4 text-sm">
										Due to the term starting very soon, we cannot accept a
										deposit at this stage and require the full fee or an
										instalment subscription today to secure your place.
									</p>
								</div>
							)}
							{!state.Checkout.termFullPaymentNow &&
								state.Checkout.termPriceRemainingFormatted &&
								state.Checkout.termBalanceDueDate && (
									<Accordion
										hideIndicator={true}
										selectedKeys={
											showDepositInfo && !showInstalmentInfo
												? ['depositInfo']
												: []
										}
										defaultExpandedKeys={
											showDepositInfo && !showInstalmentInfo
												? ['depositInfo']
												: []
										}
									>
										<AccordionItem
											key="depositInfo"
											classNames={{
												heading: 'hidden',
												content: 'p-0 mb-6',
											}}
										>
											<h2 className="mb-1 text-sm">Payment Schedule</h2>
											<dl className="mb-2 grid w-full grid-cols-[repeat(2,auto)] gap-x-4 text-sm">
												<dt className="min-w-28">Today</dt>
												<dd>{state.Checkout.termPriceDepositFormatted.replace('.00', '')}</dd>
												<dt>{state.Checkout.termBalanceDueDate}</dt>
												<dd>
													{state.Checkout.termPriceRemainingFormatted.replace('.00', '')}{' '}
													<span className="text-xs">(Remaining Balance)</span>
												</dd>
											</dl>
											<p className="max-w-96 text-xs">
												The remaining balance will be automatically collected
												using the card details provided for the deposit today.
											</p>
										</AccordionItem>
									</Accordion>
								)}
						</RadioGroup>
					)}
				/>

				<div className="col-span-2 mx-auto mt-8 flex w-full items-center justify-center gap-x-4 lg:mx-0">
					<Button
						variant="bordered"
						onPress={onBack}
						className="disabled:hidden"
					>
						<FaChevronLeft size={12} className="text-foreground" />
						Back
					</Button>
					<Button
						color="primary"
						radius="sm"
						variant="solid"
						type="submit"
						isLoading={isLoading}
					>
						Proceed to make payment
						<FaChevronRight size={12} />
					</Button>
				</div>
			</form>
		</>
	)
})

CheckoutFormPayment.displayName = 'CheckoutFormPayment'

export default CheckoutFormPayment
