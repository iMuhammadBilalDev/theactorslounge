'use client'

import clsx from 'clsx'
import React, { useEffect, useState } from 'react'
import { Input } from '@nextui-org/input'
import type { InputProps } from '@nextui-org/input'
import { Select, SelectItem } from '@nextui-org/select'
import { Checkbox } from '@nextui-org/checkbox'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { Link } from '@nextui-org/link'
import { DateInput } from '@nextui-org/date-input'
import { Autocomplete, AutocompleteItem } from '@nextui-org/autocomplete'
import { useStateMachine } from 'little-state-machine'
import { Controller, SubmitHandler, useForm, useWatch } from 'react-hook-form'
import { updateAction } from './../checkout.session'
import type { CheckoutState } from './../checkout.types'
import { Button } from '@nextui-org/button'
import { FaChevronRight, FaSpinner } from 'react-icons/fa'
import { parseDate } from '@internationalized/date'
import { saveToDbAndPipedrive } from './actions'
import { useReCAPTCHA } from '@/lib/recaptcha/recaptcha'
import Client, { Suggestion } from 'getaddress-api'
import { usePathname } from 'next/navigation'

import {
	CalendarDate,
	Drawer,
	DrawerBody,
	DrawerContent,
	DrawerHeader,
	Tooltip,
	useDisclosure,
} from '@nextui-org/react'
import { useAuth } from '@/context/AuthContext'
import { FiInfo } from 'react-icons/fi'
import { useSearchParams } from 'next/navigation'

interface CheckoutFormDetailsProps
	extends React.HTMLAttributes<HTMLFormElement> {
	onBack: () => void
	onNext: () => void
}

const validLocations = [
	"Birmingham",
	"Bristol",
	"Cambridge",
	"Canterbury",
	"Cardiff",
	"Colchester",
	"Eastbourne",
	"Northampton",
	"Norwich",
	"Oxford",
	"Reading",
	"Southampton",
	"Stratford-upon-Avon",
];

const CheckoutFormDetails = React.forwardRef<
	HTMLFormElement,
	CheckoutFormDetailsProps
>(({ className, onBack, onNext, ...props }, ref) => {
	const {
		register,
		handleSubmit,
		control,
		watch,
		setValue,
		getValues,
		setError,
		clearErrors,
		formState: { errors },
	} = useForm<CheckoutState>()
	const params = useSearchParams()
	const [isLoading, setIsLoading] = useState(false)
	const [isDisabled, setIsDisabled] = useState(false)
	const classLevelFromParams = params.get("classLevel")
	const classLocationFromParams = params.get("classLocation")
	const { actions, state } = useStateMachine({ updateAction })
	const [generalError, setGeneralError] = useState<string | null>(null)
	const { executeReCAPTCHA, recaptchaError, ReCAPTCHAComponent } =
		useReCAPTCHA()

	const { user, authLoading, setRefreshAuth } = useAuth()
	const [isPasswordVisible, setIsPasswordVisible] = useState(false);
	const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);

	const togglePasswordVisibility = () => setIsPasswordVisible((prev) => !prev);
	const toggleConfirmPasswordVisibility = () => setIsConfirmPasswordVisible((prev) => !prev);

	useEffect(() => {
		const from = localStorage.getItem('from')
		if (from && from === "dashboard") {
			setIsDisabled(true)
		}

		return () => {
			localStorage.removeItem("from")
		}
	}, [])

	useEffect(() => {
		const loc = classLocationFromParams;
		const lvl = classLevelFromParams ? Number(classLevelFromParams) : null;

		const isValidLocation = loc && validLocations.includes(loc);
		const isValidLevel = isValidLocation && lvl !== null && locationLevels[loc]?.includes(lvl);

		if (isValidLocation) {
			setValue("classLocation", loc, { shouldValidate: true });
		}

		if (classLevelFromParams) {
			if (isValidLevel) {
				setValue("classLevel", String(lvl), { shouldValidate: true });
			} else {
				setValue("classLevel", "", { shouldValidate: true });
			}
		}
	}, [classLocationFromParams, classLevelFromParams, setValue]);


	const processFormSubmission: SubmitHandler<CheckoutState> = async (
		formInput: CheckoutState,
	) => {
		try {
			setGeneralError(null)
			setIsLoading(true)

			const token = await executeReCAPTCHA()
			if (!token) throw new Error(recaptchaError || 'ReCAPTCHA failed')

			if (!formInput.email) {
				formInput.email = state.Checkout.email !== '' ? state.Checkout.email : user?.authUser?.email
				formInput.emailConfirm = state.Checkout.email !== '' ? state.Checkout.email : user?.authUser?.email
			}

			const [dbId, personId, dealId, authUser] = await saveToDbAndPipedrive(user.userData, formInput, state.Checkout.dealId)
			if (authUser?.error) {
				throw new Error(authUser.error)
			}

			const newState = {
				...formInput,
				experienceLevel: (formInput.classLevel == '2' || formInput.classLevel == '3') ? 'pro' : 'beginner'
			}
			if (dbId) newState.dbId = dbId
			if (personId) newState.personId = personId
			if (dealId) newState.dealId = dealId
			newState.renewProductId = 0

			setRefreshAuth((prev: boolean) => !prev)
			actions.updateAction(newState)
			onNext()

		} catch (error: any) {
			const message = error?.message;
			const signInFailed = message === "Internal Server Error. Please Sign In again.";
			const isInvalidCredentials = message === "Invalid Credentials! User already registered.";

			setGeneralError(
				isInvalidCredentials
					? "isInvalidCredentials"
					: signInFailed
						? "signInFailed"
						: "Unable to process your request right now. Please try again soon."
			);

		} finally {
			setIsLoading(false)
		}
	}

	const inputStyleProps: Pick<InputProps, 'labelPlacement' | 'classNames'> = {
		labelPlacement: 'outside',
		classNames: {
			label: 'group-data-[filled-within=true]:text-default-700 text-left',
		},
	}

	const [showAboutUsOtherField, setShowAboutUsOtherField] = useState(false)

	const [suggestedAddresses, setSuggestedAddresses] = useState<
		Array<Suggestion>
	>([])

	const [isSuggestedAddressesLoading, setIsSuggestedAddressesLoading] =
		useState<boolean>(false)

	const searchAddresses = (postcode: string): void => {
		if (!postcode.length) {
			return
		}

		let addressAPI = new Client(process.env.NEXT_PUBLIC_GET_ADDRESS_KEY ?? '')
		addressAPI
			.autocomplete(postcode)
			.then((result) => {
				if (result.isSuccess) {
					setSuggestedAddresses(result.toSuccess().suggestions)
					clearErrors('postcode')
				} else {
					setError('postcode', {
						type: 'manual',
						message:
							'Failed to retrieve addresses from postcode: ' +
							result.toFailed().message,
					})
				}
			})
			.finally(() => setIsSuggestedAddressesLoading(false))
	}

	const { isOpen, onOpen, onOpenChange } = useDisclosure()
	const [drawerTitle, setDrawerTitle] = useState('')
	const [drawerContent, setDrawerContent] = useState('')

	interface FetchedContent {
		terms: string
		privacy: string
	}

	type drawerPageSlug = keyof FetchedContent

	const [fetchedContent, setFetchedContent] = useState<FetchedContent>({
		terms: '',
		privacy: '',
	})

	const openDrawer = async (
		title: string,
		slug: drawerPageSlug,
	): Promise<void> => {
		setDrawerTitle(title)
		onOpen()

		if (fetchedContent[slug]) {
			setDrawerContent(fetchedContent[slug])
			return
		}

		setDrawerContent('')

		try {
			const response = await fetch(`/${slug}`)
			const data = await response.text()

			const parser = new DOMParser()
			const doc = parser.parseFromString(data, 'text/html')
			const targetDiv = doc.querySelector('.md\\:text-md') // Get content inside class

			if (targetDiv) {
				setFetchedContent((prevContent) => ({
					...prevContent,
					[slug]: targetDiv.outerHTML,
				}))

				setDrawerContent(targetDiv.outerHTML)
			} else {
				setDrawerContent('An error occurred while fetching the content.')
			}
		} catch (error) {
			setDrawerContent('An error occurred while fetching the content.')
		}
	}

	const password = watch('password');

	const isUsedLoggedIn = () => {
		return Object.keys(user?.authUser).length > 0
	}

	const getDefaultClassLocation = () => {
		const matchedLocation = classLocationFromParams &&
			validLocations.find(loc => loc === classLocationFromParams);

		return matchedLocation || state.Checkout.classLocation || '';
	}

	const locationLevels: Record<string, number[]> = {
		Birmingham: [1],
		Bristol: [1, 2],
		Cambridge: [1, 2, 3],
		Canterbury: [1, 2, 3],
		Cardiff: [1],
		Colchester: [1, 3],
		Eastbourne: [1, 2, 3],
		Northampton: [1],
		Norwich: [1, 2, 3],
		Oxford: [1, 2],
		Reading: [1, 2],
		Southampton: [1],
		"Stratford-upon-Avon": [1, 2],
	};

	const selectedLocation = useWatch({
		control,
		name: "classLocation",
	});

	const availableLevels = locationLevels[selectedLocation] || [];

	const levelDescriptions: Record<number, string> = {
		1: "For beginners or those without any formal actor training",
		2: "For those who have had previous acting experience or training",
		3: "For those who have worked professionally, had previous substantial training or progressed through previous courses at The Actor’s Lounge",
	};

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
				onSubmit={handleSubmit((data) => processFormSubmission(data))}
				noValidate
			>
				<Input
					label="First Name"
					placeholder="Type your first name here"
					{...inputStyleProps}
					isRequired
					errorMessage={errors?.firstName?.message ? errors?.firstName?.message : 'Required'}
					isInvalid={!!errors?.firstName}
					{...register('firstName', {
						required: true,
					})}
					defaultValue={state.Checkout.firstName}
				/>

				<Input
					label="Last Name"
					placeholder="Type your last name here"
					isRequired
					errorMessage={errors?.lastName?.message ? errors?.lastName?.message : 'Required'}
					isInvalid={!!errors?.lastName}
					{...inputStyleProps}
					{...register('lastName', {
						required: true,
					})}
					defaultValue={state.Checkout.lastName}
				/>

				<Input
					label="Email"
					type="email"
					disabled={isUsedLoggedIn()}
					placeholder="joe.blogs@gmail.com"
					{...inputStyleProps}
					isRequired={!isUsedLoggedIn()} // Visual indicator
					errorMessage={errors?.email?.message ? errors?.email?.message : 'Required'}
					isInvalid={!!errors?.email}
					{...register('email', {
						required: !isUsedLoggedIn() ? 'Email is required' : false, // Matches isRequired
						validate: {
							noSpaces: (value) => !/\s/.test(value) || 'Email must not contain spaces',
						}
					})}
					defaultValue={state.Checkout.email !== '' ? state.Checkout.email : user?.authUser?.email}
				/>

				<Input
					label="Confirm Email"
					type="email"
					disabled={isUsedLoggedIn()}
					placeholder="joe.blogs@gmail.com"
					{...inputStyleProps}
					isRequired={!isUsedLoggedIn()} // Visual indicator
					errorMessage={
						errors?.emailConfirm?.type === 'required'
							? 'Required'
							: errors?.emailConfirm?.message
					}
					isInvalid={!!errors?.emailConfirm}
					{...register('emailConfirm', {
						required: !isUsedLoggedIn() ? 'Please confirm your email' : false, // Matches isRequired
						validate: {
							noSpaces: (value) => !/\s/.test(value) || 'Email must not contain spaces',
							matchesEmail: (value) => value === getValues('email') || 'Emails do not match',
						},
					})}
					defaultValue={state.Checkout.emailConfirm !== '' ? state.Checkout.emailConfirm : user?.authUser?.email}
				/>

				{!isUsedLoggedIn() && !authLoading && (
					<>
						<Input
							label="Password"
							type={isPasswordVisible ? 'text' : 'password'} // Toggle input type
							placeholder="Enter your password"
							{...inputStyleProps}
							isRequired
							errorMessage={errors?.password && 'Required'}
							isInvalid={!!errors?.password}
							autoComplete="new-password"
							{...register('password', { required: true })}
							defaultValue={state.Checkout.password}
							endContent={
								<Button
									isIconOnly
									variant="light"
									size="sm"
									onPress={togglePasswordVisibility}
									aria-label="Toggle password visibility"
								>
									{isPasswordVisible ? <FaEyeSlash /> : <FaEye />}{' '}
									{/* Toggle eye icon */}
								</Button>
							}
						/>

						<Input
							label="Confirm Password"
							type={isConfirmPasswordVisible ? 'text' : 'password'} // Toggle input type
							placeholder="Enter confirm password"
							{...inputStyleProps}
							isRequired
							errorMessage={
								errors?.passwordConfirm?.message
									? errors?.passwordConfirm?.message
									: 'Required'
							}
							isInvalid={!!errors?.passwordConfirm}
							autoComplete="new-password"
							{...register('passwordConfirm', {
								required: true,
								validate: {
									matchesPassword: (value) => value === getValues('password') || 'Passwords do not match',
								},
							})}
							defaultValue={state.Checkout.passwordConfirm}
							endContent={
								<Button
									isIconOnly
									variant="light"
									size="sm"
									onPress={toggleConfirmPasswordVisibility}
									aria-label="Toggle confirm password visibility"
								>
									{isConfirmPasswordVisible ? <FaEyeSlash /> : <FaEye />}{' '}
									{/* Toggle eye icon */}
								</Button>
							}
						/>
					</>
				)}

				<Input
					label="Telephone"
					placeholder="Enter your telephone number"
					type="number"
					isRequired
					errorMessage={errors?.telephone?.message ? errors?.telephone?.message : 'Required'}
					isInvalid={!!errors?.telephone}
					{...inputStyleProps}
					{...register('telephone', {
						required: true,
						validate: {
							noSpaces: (value) => !/\s/.test(value) || 'Telephone number must not contain spaces',
						},
					})}
					defaultValue={state.Checkout.telephone}
				/>

				<Controller
					name="dateOfBirth"
					control={control}
					rules={{ required: true }}
					defaultValue={state.Checkout.dateOfBirth || ''}
					render={({ field }) => (
						<DateInput
							label="Date of Birth"
							labelPlacement="outside"
							className="text-left"
							{...inputStyleProps}
							isRequired
							onChange={(date: CalendarDate | null) =>
								field.onChange(date?.toString())
							}
							errorMessage={errors?.dateOfBirth && 'Required'}
							isInvalid={!!errors?.dateOfBirth}
							defaultValue={
								state.Checkout.dateOfBirth
									? parseDate(state.Checkout.dateOfBirth)
									: null
							}
						/>
					)}
				/>

				<div className="col-span-2 flex w-full flex-col gap-4 lg:flex-row">
					<Input
						label="Post Code"
						placeholder="Enter your post code"
						{...inputStyleProps}
						className="w-full lg:w-1/3"
						isRequired
						errorMessage={
							errors?.postcode &&
							(errors.postcode.message ? errors.postcode.message : 'Required')
						}
						isInvalid={!!errors?.postcode}
						{...register('postcode', { required: true })}
						onBlur={(event) => {
							// @ts-ignore
							searchAddresses(event.target.value)
						}}
						defaultValue={state.Checkout.postcode}
					/>
					<Controller
						name="address"
						control={control}
						defaultValue={state.Checkout.address || ''}
						render={({ field }) => (
							<Autocomplete
								className="w-full lg:w-2/3"
								isLoading={isSuggestedAddressesLoading}
								items={suggestedAddresses.filter((item) =>
									item.address
										.toLowerCase()
										.includes(field.value?.toLowerCase() || ''),
								)}
								label="Address"
								labelPlacement="outside"
								placeholder="Select your address from postcode"
								errorMessage={errors?.address?.message}
								isInvalid={!!errors?.address}
								onInputChange={(input) => {
									setValue('address', input)
								}}
								defaultInputValue={state.Checkout.address}
							>
								{(item) => (
									<AutocompleteItem key={item.id} className="capitalize">
										{item.address}
									</AutocompleteItem>
								)}
							</Autocomplete>
						)}
					/>
				</div>

				<div className="col-span-2 flex w-full flex-col items-start gap-4 lg:flex-row">
					{/* classLocation controller (unchanged) */}
					<Controller
						name="classLocation"
						control={control}
						rules={{ required: true }}
						defaultValue={getDefaultClassLocation()}
						render={({ field: { onChange, value } }) => (
							<Select
								label="Class Location"
								labelPlacement="outside"
								placeholder="Select a location"
								isRequired
								onChange={onChange}
								isInvalid={!!errors?.classLocation}
								errorMessage={errors?.classLocation && "Required"}
								selectedKeys={value ? [value] : []}
							>
								{Object.keys(locationLevels).map((loc) => (
									<SelectItem key={loc}>{loc}</SelectItem>
								))}
							</Select>
						)}
					/>

					{/* classLevel controller (filtered by location) */}
					<Controller
						name="classLevel"
						control={control}
						rules={{ required: "Required" }}
						defaultValue={state.Checkout.classLevel}
						render={({ field: { onChange, value } }) => {
							const currentLocation = useWatch({ control, name: "classLocation" }) || getValues("classLocation");
							const availableLevels = locationLevels[currentLocation] || [];
							const hasLocation = !!currentLocation;

							const isValid = availableLevels.includes(Number(value));
							if (value && !isValid) {
								onChange(""); // reset if invalid for this location
							}
							return (
								<div className="flex w-full flex-col gap-1">
									<Select
										label="Class Level"
										labelPlacement="outside"
										placeholder="Select a level"
										isDisabled={!hasLocation || isDisabled}
										isRequired
										onChange={onChange}
										isInvalid={!!errors?.classLevel}
										errorMessage={errors?.classLevel && "Required"}
										selectedKeys={value ? [value] : []}
									>
										{availableLevels.map((lvl) => (
											<SelectItem key={lvl}>{`Level ${lvl}`}</SelectItem>
										))}
									</Select>

									<div className="mb-1 hidden md:block">
										<Tooltip
											content={
												<div className="p-2">
													<ul className="mb-0">
														<li>
															<b>Level 1:</b> For beginners or those without any
															formal actor training
														</li>
														<li>
															<b>Level 2:</b> For those who have had previous
															acting experience or training
														</li>
														<li>
															<b>Level 3:</b> For those who have worked
															professionally, had previous substantial training or
															have progressed through previous courses at The
															Actor’s Lounge
														</li>
													</ul>
												</div>
											}
											delay={500}
											size="sm"
											shadow="md"
											placement="bottom-start"
											classNames={{
												content: 'max-w-96 py-2 px-4',
											}}
										>
											<span className="align-center inline-flex cursor-pointer items-center gap-1 px-1 text-tiny text-default-500">
												<FiInfo size={16} className="text-grey-400" />
												What level am I?
											</span>
										</Tooltip>
									</div>
								</div>
							);
						}}
					/>

				</div>

				<div className="col-span-2 grid w-full gap-4 lg:grid-cols-2">
					<Controller
						name="hearAboutUs"
						control={control}
						rules={{ required: true }}
						defaultValue={
							state.Checkout.hearAboutUs ? state.Checkout.hearAboutUs : ''
						}
						render={({ field: { onChange, value } }) => (
							<Select
								onChange={(event: React.ChangeEvent<HTMLSelectElement>) => {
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
								<SelectItem key="Promotional Email/Newsletter">Promotional Email/Newsletter</SelectItem>
								<SelectItem key="Search Engine">Search Engine</SelectItem>
								<SelectItem key="Radio Interview">Radio Interview</SelectItem>
								<SelectItem key="Word of Mouth">Word of Mouth</SelectItem>
								<SelectItem key="Backstage">Backstage</SelectItem>
								<SelectItem key="Mandy">Mandy</SelectItem>
								<SelectItem key="Star Now">Star Now</SelectItem>
								<SelectItem key="Other">Other</SelectItem>
							</Select>
						)}
					/>
					{showAboutUsOtherField && (
						<Input
							label="Please specify"
							placeholder="How did you hear about us?"
							{...inputStyleProps}
							{...register('hearAboutUsOther')}
							defaultValue={state.Checkout.hearAboutUsOther}
						/>
					)}
				</div>
				<Checkbox
					defaultSelected
					className="col-span-2 mt-4 lg:mt-0"
					classNames={{
						label: 'text-sm',
					}}
					color="secondary"
					size="md"
					{...register('newsletter')}
					value="Yes"
				>
					I agree to receive newsletters from The Actor's Lounge
				</Checkbox>

				<Controller
					name="terms"
					control={control}
					rules={{ required: true }}
					defaultValue={state.Checkout.terms}
					render={({ field: { onChange, value } }) => (
						<div className="col-span-2 inline-flex flex-wrap items-center gap-1">
							<Checkbox
								className="mx-0 my-2 flex p-0 text-left"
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
							<Link
								className="cursor-pointer text-sm"
								size="md"
								onPress={() => openDrawer('Terms and Conditions', 'terms')}
							>
								Terms and Conditions
							</Link>
							<span className="text-sm">and</span>
							<Link
								className="cursor-pointer text-sm"
								size="md"
								onPress={() => openDrawer('Privacy Policy', 'privacy')}
							>
								Privacy Policy
							</Link>
						</div>
					)}
				/>

				{generalError && (
					<div className="col-span-2 flex flex-col border border-butterscotch-600 px-4 py-6">
						<span className="text-small text-danger">

							{generalError === "isInvalidCredentials"
								? <div>
									Incorrect password! Please enter the correct password or <Link className="cursor-pointer text-sm" href="/login">Sign In</Link> here. If you have forgotten your password, you can <Link className="cursor-pointer text-sm" href="/forgot-password">reset it here</Link>.
								</div>
								: generalError === "signInFailed"
									? <div>
										Internal Server Error. Please try again or <Link className="cursor-pointer text-sm" href="/login">Sign In</Link> here.
									</div>
									: generalError}

						</span>
					</div>
				)}

				<div className="col-span-2 mx-auto mt-8 flex w-full items-center justify-center gap-x-4 lg:mx-0">
					<Button
						color="primary"
						radius="sm"
						variant="solid"
						type="submit"
						disabled={authLoading || isLoading}
						isLoading={isLoading}
					>
						Continue
						<FaChevronRight size={12} />
					</Button>
				</div>

				{ReCAPTCHAComponent}
			</form>

			<Drawer isOpen={isOpen} size="2xl" onOpenChange={onOpenChange}>
				<DrawerContent>
					{
						<>
							<DrawerHeader className="flex flex-col gap-1">
								{drawerTitle}
							</DrawerHeader>
							<DrawerBody>
								{!drawerContent && (
									<FaSpinner size={20} className="animate-spin" />
								)}
								{drawerContent && (
									<div
										className="portable"
										dangerouslySetInnerHTML={{ __html: drawerContent }}
									></div>
								)}
							</DrawerBody>
						</>
					}
				</DrawerContent>
			</Drawer>
		</>
	)
})

CheckoutFormDetails.displayName = 'CheckoutFormDetails'

export default CheckoutFormDetails
