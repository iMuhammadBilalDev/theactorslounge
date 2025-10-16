'use client'

import React, { useState } from 'react'
import Sidebar from '../../ui/sidebar'
import { Input } from '@nextui-org/input'
import { Button } from '@nextui-org/button'
import { FaChevronRight } from 'react-icons/fa'
import { useForgotPassword } from './useForgotPassword'
import { Link } from '@nextui-org/link'
import { toast } from 'sonner'
import { CiCircleCheck } from 'react-icons/ci'
import { FaCircleXmark } from 'react-icons/fa6'

const page = () => {
	const [email, setEmail] = useState('')
	const [isLoading, setIsLoading] = useState(false)
	const [emailError, setEmailError] = useState('')

	const validateEmail = (email: string) => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		return emailRegex.test(email)
	}

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value
		setEmail(value)

		if (!value) {
			setEmailError('Email is required')
		} else if (!validateEmail(value)) {
			setEmailError('Invalid email format')
		} else {
			setEmailError('')
		}
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()

		if (!email || emailError) return

		setIsLoading(true)

		const response = await useForgotPassword(email)
		console.log('response of email: ', response)
		if (response?.error) {
			toast('Password reset email can not be sent!', {
				icon: <FaCircleXmark size={24} color="red" />,
			})

			setIsLoading(false)
			return
		}

		toast('Password reset email sent successfully!', {
			icon: <CiCircleCheck size={24} color="green" />,
		})

		setIsLoading(false)
		setEmail('')
	}

	return (
		<div className="flex h-screen w-full flex-col gap-x-2 md:min-h-screen md:flex-row">
			<aside>
				<Sidebar
					title="Forgot Password"
					subTitle="Enter your authentic email, if it's associated with your existing account we'll send you a reset link"
				/>
			</aside>
			<section className="flex h-full flex-1 items-center justify-center p-6 lg:py-14">
				<section className="flex h-full w-full flex-col lg:w-full 2xl:w-3/5">
					<div className="mt-8 flex flex-col gap-1 py-2 text-medium text-default-500">
						<h1 className="!m-0 !p-0 text-3xl">Forgot Password?</h1>
						<p className="!m-0 !p-0 text-base font-medium">
							Enter your email address below and we'll send you a reset link
						</p>
					</div>
					<form
						onSubmit={handleSubmit}
						className="flex h-full w-full flex-col items-center justify-center gap-5"
					>
						<Input
							label="Email"
							type="email"
							placeholder="Type your email here"
							isRequired
							labelPlacement="outside"
							name="email"
							value={email}
							onChange={handleChange}
							isInvalid={!!emailError}
							errorMessage={emailError}
						/>
						<div className="mx-auto flex w-full items-center justify-center lg:mx-0">
							<Button
								color="primary"
								radius="sm"
								variant="solid"
								type="submit"
								isLoading={isLoading}
								isDisabled={isLoading || !!emailError || !email}
							>
								Send Reset Link
								<FaChevronRight size={12} />
							</Button>
						</div>
						<div className="flex w-full items-center justify-between">
							<div className="flex items-center gap-1">
								Already have an account?
								<Link
									href="/login"
									className="flex items-center justify-center"
								>
									Sign In Here
								</Link>
							</div>
						</div>
					</form>
					<div className="mt-16 md:hidden">
						<p className="mb-0 text-xs text-foreground/50">
							We work with reputable industry-leading partners to process payments
							and secure your personal information. We do not share any of your
							details with third-party sellers.{' '}
							<Link href="/privacy" target="_blank" className="text-xs">
								Learn more
							</Link>
							.
						</p>
					</div>
				</section>
			</section>
		</div>
	)
}

export default page
