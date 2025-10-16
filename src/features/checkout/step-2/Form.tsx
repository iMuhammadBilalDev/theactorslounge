'use client'

import React, { useState } from 'react'
import type { InputProps } from '@nextui-org/input'
import { Input, Textarea } from '@nextui-org/input'
import { Tooltip } from '@nextui-org/tooltip'
import { FiInfo } from 'react-icons/fi'
import { Radio, RadioGroup } from '@nextui-org/radio'
import { Accordion, AccordionItem } from '@nextui-org/accordion'
import { Select, SelectItem } from '@nextui-org/select'
import clsx from 'clsx'
import type { SubmitHandler } from 'react-hook-form'
import { Controller, useForm } from 'react-hook-form'
import { Button } from '@nextui-org/button'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useStateMachine } from 'little-state-machine'
import type { CheckoutState } from './../checkout.types'
import { updateAction } from '../checkout.session'
import { prependBaseUrl, stripBaseUrl } from '@/util/url'
import { saveToDbAndPipedrive } from './actions'

interface CheckoutFormProfileProps
	extends React.HTMLAttributes<HTMLFormElement> {
	onBack: () => void
	onNext: (experienceLevel: string) => void
}

const CheckoutFormProfile = React.forwardRef<
	HTMLFormElement,
	CheckoutFormProfileProps
>(({ className, onBack, onNext, ...props }, ref) => {
	const {
		register,
		handleSubmit,
		control,
		setValue,
		formState: { errors },
	} = useForm<CheckoutState>()
	const { actions, state } = useStateMachine({ updateAction })
	const [isLoading, setIsLoading] = useState(false)
	const [showExperienceFields, setShowExperienceFields] = useState(
		state.Checkout.classLevel != '1',
	)
	const [showAddedInfoField, setShowAddedInfoField] = useState(
		!!state.Checkout.disabilities?.length,
	)
	const [showGenderField, setShowGenderField] = useState(
		!!state.Checkout.genderInfo,
	)
	const inputProps: Pick<InputProps, 'labelPlacement' | 'classNames'> = {
		labelPlacement: 'outside',
		classNames: {
			label: 'group-data-[filled-within=true]:text-default-700',
		},
	}

	const baseUrl = 'https://app.spotlight.com/'

	const onSubmit: SubmitHandler<CheckoutState> = async (formInput) => {
		if (Object.keys(errors).length !== 0) return

		setIsLoading(true)

		if (formInput.spotlightUrl) {
			formInput.spotlightUrl = prependBaseUrl(formInput.spotlightUrl, baseUrl)
		}

		formInput.experienceLevel =
			state.Checkout.classLevel == '2' || state.Checkout.classLevel == '3'
				? 'pro'
				: 'beginner'

		try {
			await saveToDbAndPipedrive(formInput, state.Checkout)

			actions.updateAction(formInput) // (TODO: Rename `updateAction` to `updateState`)
			onNext(formInput.experienceLevel)
		} catch (error) {
			console.log('Internal Server Error! Please try again.')
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<>
			<div className="py-2 text-medium text-default-500">
				<h1 className="text-3xl">Your Profile</h1>
			</div>
			<form
				ref={ref}
				{...props}
				className={clsx(
					className,
					'flex flex-col items-start gap-x-6 gap-y-3 sm:grid sm:grid-cols-2 lg:grid',
				)}
				onSubmit={handleSubmit(onSubmit)}
				noValidate
			>
				{/*
					---
					Experience Details
					---
				*/}
				<div className="col-span-2">
					<Accordion
						className="my-0 px-0"
						hideIndicator={true}
						selectedKeys={showExperienceFields ? ['experienceFields'] : []}
						defaultExpandedKeys={
							showExperienceFields ? ['experienceFields'] : []
						}
					>
						<AccordionItem
							key="experienceFields"
							classNames={{
								heading: 'hidden',
								content: 'flex flex-col lg:flex-row gap-4 justify-between',
							}}
						>
							<Controller
								name="experienceInfo"
								control={control}
								rules={{ maxLength: 500, required: true }}
								defaultValue={
									state.Checkout.experienceInfo
										? state.Checkout.experienceInfo
										: ''
								}
								render={({ field: { onChange, onBlur, value } }) => (
									<Textarea
										label="Prior Acting Experience"
										labelPlacement="outside"
										placeholder="Enter a brief summary"
										defaultValue={state.Checkout.experienceInfo}
										onValueChange={onChange}
										isRequired
										description={
											<span className={value.length > 500 ? 'text-danger' : ''}>
												{value.length} / 500 characters left
											</span>
										}
										isInvalid={errors?.experienceInfo ? true : false}
										errorMessage={
											errors?.experienceInfo && value.trim().length > 0
												? 'Must be shorter than 500 characters'
												: 'Required'
										}
									/>
								)}
							/>
							<Controller
								name="spotlightUrl"
								control={control}
								defaultValue={
									state.Checkout.spotlightUrl
										? stripBaseUrl(state.Checkout.spotlightUrl, baseUrl)
										: ''
								}
								render={({ field: { onChange, value } }) => (
									<Input
										type="url"
										label="Spotlight Page URL"
										labelPlacement="outside"
										description="Enter your numerical View PIN"
										startContent={
											<div className="pointer-events-none flex items-center">
												<span className="text-small text-default-400">
													https://app.spotlight.com/
												</span>
											</div>
										}
										value={value}
										onChange={(e) => onChange(e.target.value)}
										isInvalid={errors?.spotlightUrl ? true : false}
										errorMessage={errors?.spotlightUrl && 'Invalid URL'}
									/>
								)}
							/>
						</AccordionItem>
					</Accordion>
				</div>

				<Controller
					name="english"
					control={control}
					rules={{ required: true }}
					defaultValue={state.Checkout.english ? state.Checkout.english : ''}
					render={({ field: { onChange } }) => (
						<RadioGroup
							label="English is first language"
							orientation="horizontal"
							classNames={{
								label:
									'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
							}}
							isRequired
							onChange={onChange}
							isInvalid={errors?.english ? true : false}
							errorMessage={errors?.english && 'Required'}
							defaultValue={state.Checkout.english}
						>
							<Radio
								value="Yes"
								classNames={{
									wrapper: 'group-data-[selected=true]:border-secondary',
									control:
										'bg-secondary border-secondary data-[selected=true]:border-secondary',
								}}
							>
								Yes
							</Radio>
							<Radio
								value="No"
								classNames={{
									wrapper: 'group-data-[selected=true]:border-secondary',
									control:
										'bg-secondary border-secondary data-[selected=true]:border-secondary',
								}}
							>
								No
							</Radio>
						</RadioGroup>
					)}
				/>

				{/*
					---
					Gender
					---
				*/}
				<Controller
					name="gender"
					control={control}
					defaultValue={state.Checkout.gender ? state.Checkout.gender : ''}
					render={({ field: { onChange, value } }) => (
						<div className="flex w-full flex-col gap-1">
							<Select
								label="Gender"
								placeholder="Select your gender"
								selectionMode="single"
								labelPlacement="outside"
								classNames={{
									label:
										'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
									helperWrapper: 'text-left text-default-500',
								}}
								selectedKeys={value ? [value] : []}
								onChange={(event) => {
									onChange(event)
									if (event.target.value === 'Other') {
										setShowGenderField(true)
									} else {
										setShowGenderField(false)
										setValue('genderInfo', '')
									}
								}}
							>
								<SelectItem key="Female">Female</SelectItem>
								<SelectItem key="Male">Male</SelectItem>
								<SelectItem key="Non-binary">Non-binary</SelectItem>
								<SelectItem key="Other">
									Another term (Please specify)
								</SelectItem>
								<SelectItem key="Prefer not to say">
									Prefer not to say
								</SelectItem>
							</Select>
							<div className="mb-1 hidden md:block">
								<Tooltip
									content={
										<div>
											<b>Privacy Note:</b> The gender information you provide is
											collected solely to support balanced casting in class
											exercises. Supplying this information is optional. Your
											response will be stored securely, accessed only by staff
											responsible for class planning, and will not be shared
											outside the organisation. It will be kept only for as long
											as necessary for class administration and then securely
											deleted.
										</div>
									}
									size="sm"
									shadow="md"
									placement="bottom-start"
									classNames={{
										content: 'max-w-96 py-2 px-4',
									}}
								>
									<span className="align-center flex cursor-pointer gap-1 px-1 text-tiny text-default-500">
										<FiInfo size={16} className="text-grey-400 mt-0.5" />
										Why do we collect gender information?
									</span>
								</Tooltip>
							</div>
							<div className="md:hidden">
								<Accordion className="px-0">
									<AccordionItem
										aria-label="Why do we collect gender information?"
										title="Why do we collect this information?"
										startContent={
											<FiInfo size={17} className="text-grey-400" />
										}
										classNames={{
											title: 'mb-0 text-tiny text-default-500 font-body',
											heading: 'mb-0',
											indicator: 'text-sm',
											trigger: 'mt-1 py-1 px-0 gap-2',
											content: 'py-0 leading-none',
										}}
									>
										<span className="text-tiny text-default-500">
											<b>Privacy Note:</b> The gender information you provide is
											collected solely to support balanced casting in class
											exercises. Supplying this information is optional. Your
											response will be stored securely, accessed only by staff
											responsible for class planning, and will not be shared
											outside the organisation. It will be kept only for as long
											as necessary for class administration and then securely
											deleted.
										</span>
									</AccordionItem>
								</Accordion>
							</div>
						</div>
					)}
				/>

				{/*
					---
					Gender Information
					---
				*/}
				<div className="w-full md:hidden">
					<Accordion
						className="px-0"
						hideIndicator={true}
						selectedKeys={showGenderField ? ['gender'] : []}
						defaultExpandedKeys={showGenderField ? ['gender'] : []}
						itemClasses={{ content: 'py-0' }}
					>
						<AccordionItem
							key="gender"
							classNames={{
								heading: 'hidden',
							}}
						>
							<Input
								label="Gender Information"
								placeholder="Please specify"
								{...inputProps}
								{...register('genderInfo')}
								defaultValue={state.Checkout.genderInfo}
							/>
						</AccordionItem>
					</Accordion>
				</div>

				{/*
					---
					Disabilities
					---
				*/}
				<Controller
					name="disabilities"
					control={control}
					defaultValue={
						state.Checkout.disabilities ? state.Checkout.disabilities : ''
					}
					render={({ field: { onChange, onBlur, value } }) => (
						<div className="flex w-full flex-col gap-1">
							<Select
								label="Disabilities / Medical"
								placeholder="You may select more than one"
								labelPlacement="outside"
								selectionMode="multiple"
								classNames={{
									label:
										'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
									helperWrapper: 'text-left text-default-500',
								}}
								onChange={(event) => {
									onChange(event)
									setShowAddedInfoField(
										!!event.target.value && event.target.value !== 'None',
									)
								}}
								selectedKeys={
									value && typeof value === 'string' ? value.split(',') : []
								}
							>
								<SelectItem key="None">None</SelectItem>
								<SelectItem key="ADHD">ADHD</SelectItem>
								<SelectItem key="Allergies">Allergies</SelectItem>
								<SelectItem key="Anxiety">Anxiety</SelectItem>
								<SelectItem key="Autism">Autism</SelectItem>
								<SelectItem key="Chronic illness">Chronic illness</SelectItem>
								<SelectItem key="Cognitive impairment">
									Cognitive impairment
								</SelectItem>
								<SelectItem key="Dyscalculia">Dyscalculia</SelectItem>
								<SelectItem key="Dyslexia">Dyslexia</SelectItem>
								<SelectItem key="Dyspraxia">Dyspraxia</SelectItem>
								<SelectItem key="Epilepsy">Epilepsy</SelectItem>
								<SelectItem key="Hearing impairment">
									Hearing impairment
								</SelectItem>
								<SelectItem key="Learning disability">
									Learning disability
								</SelectItem>
								<SelectItem key="Mental health condition">
									Mental health condition
								</SelectItem>
								<SelectItem key="Physical disability">
									Physical disability
								</SelectItem>
								<SelectItem key="Speech or language disorder">
									Speech or language disorder
								</SelectItem>
								<SelectItem key="Visual impairment">
									Visual impairment
								</SelectItem>
								<SelectItem key="Other">Other</SelectItem>
								<SelectItem key="Prefer not to say">
									Prefer not to say
								</SelectItem>
							</Select>
							<div className="mb-1 hidden md:block">
								<Tooltip
									content="We collect and use personal information for the purposes of student education and welfare to provide students with the academic, pastoral, and wellbeing support they require."
									size="sm"
									shadow="md"
									placement="bottom-start"
									classNames={{
										content: 'max-w-96 py-2 px-4',
									}}
								>
									<span className="align-center flex cursor-pointer gap-1 px-1 text-tiny text-default-500">
										<FiInfo size={17} className="text-grey-400" />
										Why do we collect this information?
									</span>
								</Tooltip>
							</div>
							<div className="md:hidden">
								<Accordion className="px-0">
									<AccordionItem
										aria-label="Why do we collect this information?"
										title="Why do we collect this information?"
										startContent={
											<FiInfo size={17} className="text-grey-400" />
										}
										classNames={{
											title: 'mb-0 text-tiny text-default-500 font-body',
											heading: 'mb-0',
											indicator: 'text-sm',
											trigger: 'mt-1 py-1 px-0 gap-2',
											content: 'py-0 leading-none',
										}}
									>
										<span className="text-tiny text-default-500">
											We collect and use personal information for the purposes
											of student education and welfare to provide students with
											the academic, pastoral, and wellbeing support they
											require.
										</span>
									</AccordionItem>
								</Accordion>
							</div>
						</div>
					)}
				/>

				{/*
					---
					Gender Information
					---
				*/}
				<div className="hidden w-full md:block">
					<Accordion
						className="px-0"
						hideIndicator={true}
						selectedKeys={showGenderField ? ['gender'] : []}
						defaultExpandedKeys={showGenderField ? ['gender'] : []}
						itemClasses={{ content: 'py-0' }}
					>
						<AccordionItem
							key="gender"
							classNames={{
								heading: 'hidden',
							}}
						>
							<Input
								label="Gender Information"
								placeholder="Please specify"
								{...inputProps}
								{...register('genderInfo')}
								defaultValue={state.Checkout.genderInfo}
							/>
						</AccordionItem>
					</Accordion>
				</div>

				{/*
					---
					Additional Information
					---
				*/}
				<div className="col-span-2">
					<Accordion
						className="my-0 px-0"
						hideIndicator={true}
						selectedKeys={showAddedInfoField ? ['addedInfoField'] : []}
						defaultExpandedKeys={showAddedInfoField ? ['addedInfoField'] : []}
					>
						<AccordionItem
							key="addedInfoField"
							classNames={{
								heading: 'hidden',
								content: 'flex flex-row gap-4 justify-between',
							}}
						>
							<Controller
								name="addedInfo"
								control={control}
								rules={{ maxLength: 500, required: true }}
								defaultValue={
									state.Checkout.addedInfo ? state.Checkout.addedInfo : ''
								}
								render={({ field: { onChange, onBlur, value } }) => (
									<Textarea
										label="Additional Information & Support Strategies"
										labelPlacement="outside"
										minRows={2}
										placeholder="Please provide any further information or specific strategies that might help us to support you"
										description="You can also email about support (either now or in the future) by contacting: support@theactorslounge.co.uk"
										className="mt-4 lg:mt-0"
										classNames={{
											label:
												'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
											description: 'text-default-500',
										}}
										defaultValue={state.Checkout.addedInfo}
										onValueChange={onChange}
									/>
								)}
							/>
						</AccordionItem>
					</Accordion>
				</div>

				{/*
					---
					Reasons for Joining
					---
				*/}
				<Textarea
					label="Reasons for Joining"
					labelPlacement="outside"
					minRows={2}
					placeholder="Tell us a bit about why you'd like to join The Actor's Lounge"
					className="col-span-2"
					classNames={{
						label:
							'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
					}}
					disableAnimation
					{...register('joinReasons')}
					defaultValue={state.Checkout.joinReasons}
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
						Continue
						<FaChevronRight size={12} />
					</Button>
				</div>
			</form>
		</>
	)
})

CheckoutFormProfile.displayName = 'CheckoutFormProfile'

export default CheckoutFormProfile
