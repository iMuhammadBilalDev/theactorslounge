'use client'

import React, { useState } from 'react'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { useFormSubmission } from './useFormSubmission'
import type { BlockBaseProps } from '@/features/blocks/base.types'
import type { FormInterestState } from './form-interest.types'
import type { FormInterest as FormInterestType } from '@/lib/sanity.types'
import { useRouter } from 'next/navigation'
import { Container } from '@/ui/container'
import { FormInput } from '@/ui/FormInput'
import { Button } from '@nextui-org/button'
import { Textarea } from '@nextui-org/input'
import { RadioGroup } from '@nextui-org/radio'
import { RadioLarge } from '@/ui/radio-large'
import { Accordion, AccordionItem } from '@nextui-org/accordion'
import { Select, SelectItem } from '@nextui-org/select'
import { DateInput } from '@nextui-org/date-input'
import { DateValue } from '@internationalized/date'
import { buildText } from '@/util'
import { useReCAPTCHA } from '@/lib/recaptcha/recaptcha'
import { Checkbox } from '@nextui-org/checkbox'

export interface FormInterestProps
	extends React.ComponentPropsWithoutRef<'section'>,
	Partial<FormInterestType>,
	BlockBaseProps { }

export const FormInterest = (props: FormInterestProps) => {
	const { heading, description } = {
		...props,
	} as FormInterestProps
	const form = useForm<FormInterestState>()
	const { register, handleSubmit, control, formState } = form
	const { onSubmit, isLoading, showSuccess, errorMsg } = useFormSubmission()
	const { errors } = formState
	const [showExperienceFields, setShowExperienceFields] = useState(false)
	const router = useRouter()
	const { executeReCAPTCHA, recaptchaError, ReCAPTCHAComponent } =
		useReCAPTCHA()

	const handleFormSubmit = async (data: FormInterestState) => {
		try {
			if (Object.keys(errors).length > 0) return
			const token = await executeReCAPTCHA()
			if (!token) throw new Error(recaptchaError || 'ReCAPTCHA failed')
			await onSubmit(data)
			if (!errorMsg) {
				// TODO: Temporary fix for Google Tags, find a permanent fix later
				window.location.href = '/thank-you-register-interest'
			}
		} catch (error) { }
	}

	return (
		<Container theme={props.theme} verticalPadding="tight">
			<div className="mx-auto max-w-2xl">
				<div className="mb-12">
					{heading && <h2>{heading}</h2>}
					{description && !showSuccess && !errorMsg && (
						<div className="md:text-md mt-4">{buildText(description)}</div>
					)}
				</div>

				<FormProvider {...form}>
					<form
						className="flex grid-cols-2 flex-col gap-4 pb-12 sm:grid"
						onSubmit={handleSubmit(handleFormSubmit)}
						noValidate
					>
						<FormInput
							label="First Name"
							placeholder="Type your first name here"
							isRequired
							errorMessage={errors?.firstName && 'Required'}
							isInvalid={errors?.firstName ? true : false}
							{...register('firstName', { required: true })}
						/>
						<FormInput
							label="Last Name"
							placeholder="Type your last name here"
							isRequired
							errorMessage={errors?.lastName && 'Required'}
							isInvalid={errors?.lastName ? true : false}
							{...register('lastName', { required: true })}
						/>
						<FormInput
							label="Email"
							type="email"
							placeholder="joe.blogs@gmail.com"
							isRequired
							errorMessage={errors?.email && 'Required'}
							isInvalid={errors?.email ? true : false}
							{...register('email', { required: true })}
						/>
						<FormInput
							label="Telephone"
							placeholder="Enter your telephone number"
							type="number"
							isRequired
							isInvalid={errors?.telephone ? true : false}
							{...register('telephone', {
								required: true,
								validate: {
									noSpaces: (value) => !/\s/.test(value) || 'Telephone number must not contain spaces',
								},
							})}
						/>
						<Controller
							name="dateOfBirth"
							control={control}
							rules={{ required: true }}
							render={({ field }) => (
								<DateInput
									label="Date of Birth"
									labelPlacement="outside"
									className="text-left"
									isRequired
									onChange={(date: DateValue | null) =>
										field.onChange(date?.toString())
									}
									errorMessage={errors?.dateOfBirth && 'Required'}
									isInvalid={errors?.dateOfBirth ? true : false}
								/>
							)}
						/>
						<Select
							label="Nearest Actor's Lounge Location"
							placeholder="Select one"
							labelPlacement="outside"
							isRequired
							errorMessage={errors?.classLocation && 'Required'}
							isInvalid={errors?.classLocation ? true : false}
							classNames={{
								label:
									'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
								helperWrapper: 'text-left text-default-500',
							}}
							{...register('classLocation', { required: true })}
						>
							<SelectItem key="Bristol">Bristol</SelectItem>
							<SelectItem key="Cambridge">Cambridge</SelectItem>
							<SelectItem key="Canterbury">Canterbury</SelectItem>
							<SelectItem key="Colchester">Colchester</SelectItem>
							<SelectItem key="Eastbourne">Eastbourne</SelectItem>
							<SelectItem key="Northampton">Northampton</SelectItem>
							<SelectItem key="Norwich">Norwich</SelectItem>
							<SelectItem key="Oxford">Oxford</SelectItem>
							<SelectItem key="Reading">Reading</SelectItem>
							<SelectItem key="Stratford-upon-Avon">
								Stratford-upon-Avon
							</SelectItem>
							<SelectItem value="Cardiff" key="Cardiff">
								Cardiff
							</SelectItem>
							<SelectItem value="Southampton" key="Southampton">
								Southampton
							</SelectItem>
							<SelectItem value="Birmingham" key="Birmingham">
								Birmingham
							</SelectItem>
						</Select>
						<Controller
							name="experienceLevel"
							control={control}
							rules={{ required: true }}
							defaultValue="beginner"
							render={({ field: { onChange, value  }}) => (
								<RadioGroup
									label="Acting Experience"
									classNames={{
										base: 'col-span-2',
										wrapper: 'grid grid-cols-2 gap-x-6 gap-y-3',
										label: 'text-small text-default-600 text-left',
									}}
									isRequired
									onChange={onChange}
									onValueChange={(value) =>
										setShowExperienceFields(value === 'pro')
									}
									isInvalid={errors?.experienceLevel ? true : false}
									errorMessage={errors?.experienceLevel && 'Required'}
									value={value}
								>
									<RadioLarge value="beginner" className="max-w-full">
										<span className="text-small">I am a beginner</span>
									</RadioLarge>
									<RadioLarge value="pro" className="max-w-full">
										<span className="text-small">I have prior experience</span>
									</RadioLarge>
								</RadioGroup>
							)}
						/>
						{showExperienceFields && (
							<Accordion
								className="col-span-2 my-0 px-0"
								hideIndicator={true}
								selectedKeys={['experienceFields']}
								defaultExpandedKeys={['experienceFields']}
							>
								<AccordionItem
									key="experienceFields"
									classNames={{
										heading: 'hidden',
										content: 'flex flex-row gap-4 justify-between',
									}}
								>
									<Textarea
										label="Prior Acting Experience"
										labelPlacement="outside"
										placeholder="Please enter a brief summary"
										className="mt-4 lg:mt-0"
										isRequired={true}
										{...register('experienceInfo', {
											required: false,
										})}
									/>
								</AccordionItem>
							</Accordion>
						)}
						<Textarea
							label="Additional Comments"
							labelPlacement="outside"
							className="col-span-2 mt-4 lg:mt-0"
							{...register('comments', { required: false })}
						/>
						<Select
							label="How did you hear about us?"
							placeholder="Select one"
							labelPlacement="outside"
							isRequired
							errorMessage={errors?.hearAboutUs && 'Required'}
							isInvalid={errors?.hearAboutUs ? true : false}
							classNames={{
								label:
									'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
								helperWrapper: 'text-left text-default-500',
							}}
							{...register('hearAboutUs', { required: true })}
						>
							<SelectItem key="Facebook">Facebook</SelectItem>
							<SelectItem key="Instagram">Instagram</SelectItem>
							<SelectItem key="Promotional Email/Newsletter">Promotional Email/Newsletter</SelectItem>
							<SelectItem key="Search Engine">Search Engine</SelectItem>
							<SelectItem key="Radio Interview">Radio Interview</SelectItem>
							<SelectItem key="Word of Mouth">Word of Mouth</SelectItem>
							<SelectItem key="Poster/Flyers">Poster/Flyers</SelectItem>
							<SelectItem key="Magazine">Magazine</SelectItem>
							<SelectItem key="Other">Other</SelectItem>
						</Select>
						<Checkbox
							defaultSelected
							className="col-span-2 mt-4 lg:mt-0"
							color="primary"
							size="sm"
							{...register('newsletter')}
							value="Yes"
						>
							I agree to receive newsletters from The Actor's Lounge
						</Checkbox>

						<div className="col-span-2 flex items-end justify-end">
							<Button
								color="primary"
								radius="sm"
								variant="solid"
								type="submit"
								isLoading={isLoading}
							>
								Submit Inquiry
							</Button>
						</div>

						<p>{errorMsg}</p>

						{(errorMsg || recaptchaError) && (
							<>
								{errorMsg && (
									<div className="col-span-2 flex flex-col border border-butterscotch-600 px-4 py-6">
										<span className="text-small text-danger">{errorMsg}</span>
									</div>
								)}
								{recaptchaError && (
									<div className="col-span-2 flex flex-col border border-butterscotch-600 px-4 py-6">
										<span className="text-small text-danger">
											An error occurred during. Please try again.
										</span>
									</div>
								)}
							</>
						)}

						{ReCAPTCHAComponent}
					</form>
				</FormProvider>
			</div>
		</Container>
	)
}
