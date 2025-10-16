'use client'

import React from 'react'
import VerticalSteps from '../sidebar-steps'
import clsx from 'clsx'
import { FaInfoCircle } from 'react-icons/fa'
import { Link } from '@nextui-org/link'
import { useStateMachine } from 'little-state-machine'
import { updateAction } from '../checkout.session'
import type { CheckoutState } from '../checkout.types'
import { TermStatus } from '@/features/availability'
import Image from 'next/image'

export type CheckoutRenewSidebarProps = React.HTMLAttributes<HTMLDivElement> & {
	currentStage?: number
	onBack?: () => void
	onNext?: () => void
	onChangePage?: (page: number) => void
	disabled?: boolean
}

const stepperClasses = clsx(
	// light
	'[--step-color:hsl(var(--nextui-secondary-400))]',
	'[--active-color:hsl(var(--nextui-secondary-400))]',
	'[--inactive-border-color:hsl(var(--nextui-secondary-200))]',
	'[--inactive-bar-color:hsl(var(--nextui-secondary-200))]',
	'[--inactive-color:hsl(var(--nextui-secondary-300))]',
	// dark
	'dark:[--step-color:rgba(255,255,255,0.1)]',
	'dark:[--active-color:hsl(var(--nextui-foreground-600))]',
	'dark:[--active-border-color:rgba(255,255,255,0.5)]',
	'dark:[--inactive-border-color:rgba(255,255,255,0.1)]',
	'dark:[--inactive-bar-color:rgba(255,255,255,0.1)]',
	'dark:[--inactive-color:rgba(255,255,255,0.2)]',
)

const CheckoutRenewSidebar = React.forwardRef<
	HTMLDivElement,
	CheckoutRenewSidebarProps
>(
	(
		{
			className,
			currentStage,
			onBack,
			onNext,
			onChangePage,
			disabled,
			...props
		},
		ref,
	) => {
		let state: Partial<{ Checkout: Partial<CheckoutState> }> = { Checkout: {} }
		if (!disabled) {
			const stateMachine = useStateMachine({ updateAction })
			state = stateMachine.state
		}
		return (
			<div
				ref={ref}
				className={clsx(
					className,
					'flex flex-col justify-between gap-6 md:h-full',
				)}
				{...props}
			>
				<div className="align-center flex flex-row gap-y-6 md:flex-col">
					<Link href="/" className="md:ml-6">
						<span className="text-inherit px-3 font-bold uppercase text-burgundy-500 dark:text-white">
							<Image
								src="/Logo_TAL_white.png"
								alt="The Actor's Lounge"
								width="100"
								height="101"
							/>
						</span>
					</Link>
					<div className="flex w-full flex-col items-start justify-center gap-y-8 px-3 md:flex-1">
						<div className="flex flex-col gap-y-6">
							<h1 className="mb-0 flex select-none gap-x-2 px-3 text-3xl md:text-5xl">
								Renewal
							</h1>
						</div>
						<div className="hidden md:flex">
							<VerticalSteps
								className={stepperClasses}
								color="secondary"
								currentStep={currentStage}
								steps={[
									{
										title: 'Hello Again',
										description: 'Identify yourself',
										disabled: disabled || false,
									},
									{
										title: 'Class Term',
										description: 'Checking availability',
										disabled: disabled || false,
									},
									{
										title: 'Payment',
										description: 'Complete your renewal',
										disabled:
											disabled ||
											state.Checkout?.termStatus === TermStatus.Full ||
											state.Checkout?.termStatus === TermStatus.Closed,
									},
								]}
								onStepChange={onChangePage}
							/>
						</div>
					</div>
				</div>
				<p className="mb-0 hidden text-xs text-foreground/50 md:block">
					We work with reputable industry-leading partners to process payments
					and secure your personal information. We do not share any of your
					details with third-party sellers.{' '}
					<Link href="/privacy" target="_blank" className="text-xs">
						Learn more
					</Link>
					.
				</p>
			</div>
		)
	},
)

CheckoutRenewSidebar.displayName = 'CheckoutRenewSidebar'

export default CheckoutRenewSidebar
