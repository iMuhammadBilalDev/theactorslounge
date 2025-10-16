'use client'

import { toast } from 'sonner'
import { useState } from 'react'
import Sidebar from '../../ui/sidebar'
import { Link } from '@nextui-org/link'
import { Input } from '@nextui-org/input'
import { login } from './useFormSubmission'
import { useRouter } from 'next/navigation'
import { Button } from '@nextui-org/button'
import { CiCircleCheck } from 'react-icons/ci'
import { FaChevronRight, FaEye, FaEyeSlash } from 'react-icons/fa'
import { useAuth } from '@/context/AuthContext'
import { FaCircleXmark } from 'react-icons/fa6'

const Page = () => {
	const router = useRouter()

	const { setRefreshAuth } = useAuth()
	const [isLoading, setIsLoading] = useState(false)
	const [showPassword, setShowPassword] = useState(false)
	const [formData, setFormData] = useState({ email: '', password: '' })

	const handleInputChange = (e) => {
		const { name, value } = e.target
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}))
	}

	const togglePasswordVisibility = () => {
		setShowPassword((prev) => !prev)
	}

	const confirmSubmit = async (e) => {
		e.preventDefault()
		if (formData.email === '' || formData.password === '') {
			console.warn('Login form validation failed - missing email or password')
			alert('Please enter your email and password')
			return
		}

		console.log('Starting login form submission', {
			email: formData.email,
			hasPassword: !!formData.password
		})

		try {
			setIsLoading(true)

			const res = await login(formData)
			if (res.error) {
				console.error('Login form submission failed:', {
					error: res.error,
					email: formData.email
				})
				toast(res.error, {
                    icon: <FaCircleXmark size={24} color="red" />,
				})
			} else {
				console.log('Login form submission successful, redirecting to dashboard', {
					userId: res.data?.user?.id,
					email: res.data?.user?.email
				})
				toast('You have signed in successfully!', {
					icon: <CiCircleCheck size={24} color="green" />,
				})
				setRefreshAuth((prev) => !prev)
				router.push('/dashboard')
			}
		} catch (error) {
			console.error('Login form submission exception:', {
				error: error,
				email: formData.email
			})
			toast('An error occurred while attempting to login.', {
				icon: <FaCircleXmark size={24} color="red" />,
			})
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<div className="flex min-h-screen w-full flex-col gap-x-2 md:max-h-screen md:overflow-y-auto md:flex-row">
			<aside>
				<Sidebar />
			</aside>
			<section className="flex h-screen overflow-y-auto flex-1 items-center justify-center p-6 !px-4 lg:py-14">
				<section className="flex h-full w-full flex-col lg:w-full 2xl:w-3/5">
					<div className="mt-8 flex flex-col gap-1 py-2 text-medium text-default-500">
						<h1 className="!m-0 !p-0 text-3xl">Welcome Back!</h1>
						<p className="!m-0 !p-0 text-base font-medium">
							Sign in to access your account and continue your journey with us.
						</p>
					</div>
					<form
						className="flex h-full w-full flex-col items-center justify-center gap-5 mt-10 md:mt-0"
						onSubmit={confirmSubmit}
						noValidate
					>
						<Input
							label="Email"
							placeholder="Type your email here"
							isRequired
							labelPlacement="outside"
							name="email"
							value={formData.email}
							onChange={handleInputChange}
						/>
						<Input
							label="Password"
							placeholder="Type your password here"
							isRequired
							labelPlacement="outside"
							type={showPassword ? 'text' : 'password'}
							name="password"
							value={formData.password}
							onChange={handleInputChange}
							endContent={
								<button
									type="button"
									onClick={togglePasswordVisibility}
									className="focus:outline-none"
								>
									{showPassword ? (
										<FaEyeSlash className="text-default-400" />
									) : (
										<FaEye className="text-default-400" />
									)}
								</button>
							}
						/>
						<div className="mx-auto flex w-full items-center justify-center lg:mx-0">
							<Button
								color="primary"
								radius="sm"
								variant="solid"
								type="submit"
								isLoading={isLoading}
								isDisabled={
									isLoading || formData.email === '' || formData.password === ''
								}
							>
								{isLoading ? 'Signing In...' : 'Sign In'}
								<FaChevronRight size={12} />
							</Button>
						</div>
						<div className=" w-full flex flex-col md:flex-row gap-2 md:gap-0 items-center justify-between mt-5 md:mt-0">
							<div className="flex items-center gap-1">
								Don't have an account?
								<Link
									href="/signup"
									className="flex items-center justify-center"
								>
									Sign Up
								</Link>
							</div>
							<Link
								href="/forgot-password"
								className="flex items-center justify-center"
							>
								Forgot Password?
							</Link>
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

export default Page
