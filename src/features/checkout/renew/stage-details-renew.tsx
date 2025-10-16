'use client'

import React, { useRef, useState } from 'react'
import type { InputProps } from '@nextui-org/input'
import { Input } from '@nextui-org/input'
import { Checkbox } from '@nextui-org/checkbox'
import { Link } from '@nextui-org/link'
import clsx from 'clsx'
import { useStateMachine } from 'little-state-machine'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { updateAction } from '../checkout.session'
import type { CheckoutState } from '../checkout.types'
import { Button } from '@nextui-org/button'
import { FaChevronRight } from 'react-icons/fa'
import { saveNewRenewalCheckout } from '@/features/checkout/checkout.actions'
import ReCAPTCHA from 'react-google-recaptcha'
import { Logger } from '@/util/logger'

interface CheckoutRenewFormDetailsProps
	extends React.HTMLAttributes<HTMLFormElement> {
	onBack: () => void
	onNext: () => void
}

const CheckoutRenewFormDetails = React.forwardRef<
	HTMLFormElement,
	CheckoutRenewFormDetailsProps
>(({ className, onBack, onNext }, ref) => {
	const {
		register,
		handleSubmit,
		control,
		setValue,
		setError,
		clearErrors,
		formState: { errors },
	} = useForm<CheckoutState>()
	const { actions, state } = useStateMachine({ updateAction })
	const [isLoading, setIsLoading] = useState(false)
	const [generalError, setGeneralError] = useState<string | null>(null)
	const recaptchaRef = useRef<ReCAPTCHA>(null)

	const processFormSubmission = async (formInput: CheckoutState) => {
		try {
			setIsLoading(true)
			const [dbId, personId, dealId, renewProductId] =
				await saveNewRenewalCheckout(formInput)
			const newState = { ...formInput }
			newState.dbId = dbId ?? ''
			newState.personId = personId ?? 0
			newState.dealId = dealId ?? 0
			newState.renewProductId = renewProductId ?? 0
			actions.updateAction(newState)
			onNext()
		} catch (error) {
			Logger.error('Error processing form submission', error)
			setGeneralError(
				'An error occurred during form submission. Please try again.',
			)
		} finally {
			setIsLoading(false)
			recaptchaRef.current?.reset()
		}
	}

	const verifyFormSubmission: SubmitHandler<CheckoutState> = async (data) => {
		if (Object.keys(errors).length === 0) {
			try {
				const token = await recaptchaRef.current?.executeAsync() // Execute reCAPTCHA and wait for the token
				if (token) {
					await processFormSubmission(data)
				} else {
					throw new Error('reCAPTCHA token is null')
				}
			} catch (error) {
				Logger.error(
					'Error during reCAPTCHA execution, or verification failed',
					error,
				)
				setGeneralError('reCAPTCHA verification failed. Please try again.')
			}
		}
	}

	const inputStyleProps: Pick<InputProps, 'labelPlacement' | 'classNames'> = {
		labelPlacement: 'outside',
		classNames: {
			label: 'group-data-[filled-within=true]:text-default-700 text-left',
		},
	}

	return (
		<>
			<div className="py-2 text-medium text-default-500">
				<h1 className="text-3xl">Your Details</h1>
			</div>
			<form
				ref={ref}
				className={clsx(
					'flex flex-col items-start gap-4 sm:grid sm:grid-cols-2',
					className,
				)}
				onSubmit={handleSubmit(verifyFormSubmission)}
				noValidate
			>
				<Input
					label="First Name"
					placeholder="Type your first name here"
					{...inputStyleProps}
					isRequired
					errorMessage={errors?.firstName && 'Required'}
					isInvalid={!!errors?.firstName}
					{...register('firstName', { required: true })}
					defaultValue={state.Checkout.firstName}
				/>

				<Input
					label="Last Name"
					placeholder="Type your last name here"
					isRequired
					errorMessage={errors?.lastName && 'Required'}
					isInvalid={!!errors?.lastName}
					{...inputStyleProps}
					{...register('lastName', { required: true })}
					defaultValue={state.Checkout.lastName}
				/>

				<Input
					label="Email"
					type="email"
					placeholder="joe.blogs@gmail.com"
					description="Please specify the email address you have registered with us"
					{...inputStyleProps}
					isRequired
					errorMessage={errors?.email && 'Required'}
					isInvalid={!!errors?.email}
					{...register('email', { required: true })}
					defaultValue={state.Checkout.email}
				/>

				<Controller
					name="terms"
					control={control}
					rules={{ required: true }}
					defaultValue={state.Checkout.terms}
					render={({ field: { onChange, value } }) => (
						<div className="col-span-2 mx-0 my-2 flex p-0 text-left">
							<Checkbox
								classNames={{
									label: 'text-sm',
								}}
								color="secondary"
								size="md"
								isRequired
								onChange={onChange}
								isSelected={value}
								isInvalid={!!errors?.terms}
								defaultSelected={state.Checkout.terms}
							>
								I have read and agree with the
							</Checkbox>
							<div>
								<Link
									className="mx-1 text-sm"
									href="/terms"
									size="md"
									target="_blank"
								>
									Terms and Conditions
								</Link>
								<span>and</span>
								<Link
									className="ml-1 text-sm"
									href="/privacy"
									size="md"
									target="_blank"
								>
									Privacy Policy
								</Link>
								<span>.</span>
							</div>
						</div>
					)}
				/>

				{generalError && (
					<div className="col-span-2 flex flex-col border border-butterscotch-600 px-4 py-6">
						<span className="text-small text-danger">
							{generalError && <>{generalError}</>}
						</span>
					</div>
				)}

				<div className="col-span-2 mx-auto mt-8 flex w-full items-center justify-center gap-x-4 lg:mx-0">
					<Button
						color="primary"
						radius="sm"
						variant="solid"
						type="submit"
						isLoading={isLoading}
					>
						Continue
						<FaChevronRight size={12} />
					</Button>
				</div>

				<ReCAPTCHA
					ref={recaptchaRef}
					size="invisible"
					sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''}
				/>
			</form>
		</>
	)
})

CheckoutRenewFormDetails.displayName = 'CheckoutRenewFormDetails'

export default CheckoutRenewFormDetails
