'use client'

import { buildText, prependBaseUrl } from '@/util'
import React, { useState } from 'react'
import { Container } from '@/ui/container'
import { FormInput } from '@/ui/FormInput'
import { Button } from '@nextui-org/button'
import { Input } from '@nextui-org/input'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { useFormSubmission } from './useFormSubmission'
import { Select, SelectItem } from '@nextui-org/select'
import { useReCAPTCHA } from '@/lib/recaptcha/recaptcha'
import type { BlockBaseProps } from '@/features/blocks/base.types'
import type { FormTutorRegisterState } from './form-tutor-application.types'
import type { FormTutorRegister as FormTutorRegisterType } from '@/lib/sanity.types'
import { FormSuccessMessage } from './FormSuccessMessage'
import { FormErrorMessage } from './FormErrorMessage'

export interface FormTutorRegisterProps
	extends React.ComponentPropsWithoutRef<'section'>,
		Partial<FormTutorRegisterType>,
		BlockBaseProps {}

export const FormTutorRegister = (props: FormTutorRegisterProps) => {
	const { heading, description, feedbackSuccess, feedbackError } = {
		...props,
	} as FormTutorRegisterProps
	const form = useForm<FormTutorRegisterState>()
	const { register, handleSubmit, control, formState } = form
	const { onSubmit, isLoading, showSuccess, errorMsg } = useFormSubmission()
	const { errors } = formState
	const { executeReCAPTCHA, recaptchaError, ReCAPTCHAComponent } =
		useReCAPTCHA()
	const [otherLocationField, setOtherLocationField] = useState(false)
	const [showAboutUsOtherField, setShowAboutUsOtherField] = useState(false)

	const handleFormSubmit = async (data: FormTutorRegisterState) => {
		try {
			if (Object.keys(errors).length > 0) return
			const token = await executeReCAPTCHA()
			if (!token) throw new Error(recaptchaError || 'ReCAPTCHA failed')

			if (data.classLocation === 'Other' && data.otherLocation) {
				data.classLocation = data.otherLocation;
			}

			delete data.otherLocation;

			await onSubmit(data)
		} catch (error) {}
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

				{/* Conditional rendering of success or error messages after form submission */}
				{(showSuccess || errorMsg) && (
					<div className="md:text-md mt-4">
						{showSuccess && (
							<FormSuccessMessage feedbackSuccess={feedbackSuccess} />
						)}
						{errorMsg && <FormErrorMessage feedbackError={feedbackError} />}
					</div>
				)}

				{/* Render the form only if there's no success or error message displayed */}
				{!showSuccess && !errorMsg && (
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
								isInvalid={!!errors?.firstName}
								{...register('firstName', { required: true })}
							/>
							<FormInput
								label="Last Name"
								placeholder="Type your last name here"
								isRequired
								errorMessage={errors?.lastName && 'Required'}
								isInvalid={!!errors?.lastName}
								{...register('lastName', { required: true })}
							/>
							<FormInput
								label="Email"
								type="email"
								placeholder="joe.blogs@gmail.com"
								isRequired
								errorMessage={errors?.email && 'Required'}
								isInvalid={!!errors?.email}
								{...register('email', { required: true })}
							/>
							<FormInput
								label="Telephone"
								placeholder="joe.blogs@gmail.com"
								type="tel"
								isRequired
								errorMessage={errors?.telephone && 'Required'}
								isInvalid={!!errors?.telephone}
								{...register('telephone', { required: true })}
							/>
							<div className="col-span-2 grid w-full gap-4 lg:grid-cols-2 items-start">
								<Controller
									name="classLocation"
									control={control}
									rules={{ required: true }}
									render={({ field }) => (
										<Select
											label="Nearest TAL Location"
											placeholder="Select one"
											labelPlacement="outside"
											isRequired
											errorMessage={errors?.classLocation && 'Required'}
											isInvalid={!!errors?.classLocation}
											classNames={{
												label:
													'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
												helperWrapper: 'text-left text-default-500',
											}}
											selectedKeys={[field.value]}
											onChange={(event: React.ChangeEvent<HTMLSelectElement>) => {
												field.onChange(event.target.value);
												setOtherLocationField(event.target.value === 'Other');
											}}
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
											<SelectItem key="Stratford-upon-Avon">Stratford-upon-Avon</SelectItem>
											<SelectItem value="Cardiff" key="Cardiff">
												Cardiff
											</SelectItem>
											<SelectItem value="Southampton" key="Southampton">
												Southampton
											</SelectItem>
											<SelectItem value="Birmingham" key="Birmingham">
												Birmingham
											</SelectItem>
											<SelectItem key="Other">Other</SelectItem>
										</Select>
									)}
								/>
								{otherLocationField && (
									<Input
										label="Please specify"
										placeholder="Your Location?"
										isRequired
										errorMessage={errors?.otherLocation && 'Required'}
										isInvalid={!!errors?.otherLocation}
										labelPlacement="outside"
										classNames={{
											label:
												'group-data-[filled-within=true]:text-default-700 text-left',
										}}
										{...register('otherLocation', { required: true })}
									/>
								)}
							</div>
							<div className="col-span-2 grid w-full gap-4 lg:grid-cols-2 items-start">
								<Controller
									name="hearAboutUs"
									control={control}
									rules={{ required: true }}
									render={({ field: { onChange, value } }) => (
										<Select
											onChange={(
												event: React.ChangeEvent<HTMLSelectElement>,
											) => {
												onChange(event.target.value)
												setShowAboutUsOtherField(event.target.value === 'Other')
											}}
											selectedKeys={value ? [value] : []}
											label="How did you hear about us?"
											placeholder="Select one"
											labelPlacement="outside"
											isRequired
											errorMessage={errors?.hearAboutUs && 'Required'}
											isInvalid={!!errors?.hearAboutUs}
											classNames={{
												label:
													'text-small text-default-600 text-left group-data-[filled=true]:text-default-600',
											}}
										>
											<SelectItem key="Facebook">Facebook</SelectItem>
											<SelectItem key="Instagram">Instagram</SelectItem>
											<SelectItem key="Promotional Email/Newsletter">
												Promotional Email/Newsletter
											</SelectItem>
											<SelectItem key="Search Engine">Search Engine</SelectItem>
											<SelectItem key="Radio Interview">
												Radio Interview
											</SelectItem>
											<SelectItem key="Word of Mouth">Word of Mouth</SelectItem>
											<SelectItem key="Backstage">Backstage</SelectItem>
											<SelectItem key="Mandy">Mandy</SelectItem>
											<SelectItem key="Star Now">Star Now</SelectItem>
											<SelectItem key="Responding to an Advert">
												Responding to an Advert
											</SelectItem>
											<SelectItem key="Other">Other</SelectItem>
										</Select>
									)}
								/>
								{showAboutUsOtherField && (
									<Input
										label="Please specify"
										placeholder="How did you hear about us?"
										{...register('hearAboutUsOther', { required: true })}
										labelPlacement="outside"
										classNames={{
											label:
												'group-data-[filled-within=true]:text-default-700 text-left',
										}}
										isRequired
										errorMessage={errors?.hearAboutUsOther && 'Required'}
										isInvalid={!!errors?.hearAboutUsOther}
									/>
								)}
							</div>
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
				)}
			</div>
		</Container>
	)
}
