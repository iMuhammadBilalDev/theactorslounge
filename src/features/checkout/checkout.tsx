'use client'

import dynamic from 'next/dynamic'
import { Link } from '@nextui-org/link'
import CheckoutSidebar from './sidebar'
import { framerTransitions } from '@/util'
import { useRouter, useSearchParams } from 'next/navigation'
import { domAnimation, LazyMotion, m } from 'framer-motion'
import React, { useState, useCallback, useMemo } from 'react'
import { useStateMachine } from 'little-state-machine'

// import { initialCheckoutState } from './checkout.session'
// import { StateMachineProvider, createStore } from 'little-state-machine'
// import { DevTool as StateMachineDevTool } from 'little-state-machine-devtools'


const CheckoutFormDetails = dynamic(() => import('./step-1/Form'), {
	ssr: false,
})
const CheckoutFormProfile = dynamic(() => import('./step-2/Form'), {
	ssr: false,
})
const CheckoutTermAvailability = dynamic(() => import('./step-3/Form'), {
	ssr: false,
})
const CheckoutFormPayment = dynamic(() => import('./step-4/stage-payment'), {
	ssr: false,
})
const CheckoutCancelled = dynamic(() => import('./step-4/stage-cancelled'), {
	ssr: false,
})
const CheckoutCompleted = dynamic(() => import('./step-4/stage-completed'), {
	ssr: false,
})
const CheckoutCompletedEarly = dynamic(
	() => import('./stage-completed-early'),
	{
		ssr: false,
	},
)

// createStore(initialCheckoutState)

interface CheckoutProps {
	isError?: boolean
	isCompleted?: boolean
	isCompletedEarly?: boolean
}

const Checkout: React.FC<CheckoutProps> = ({
	isError = false,
	isCompleted = false,
	isCompletedEarly = false,
}) => {
	const router = useRouter();
	const params = useSearchParams();
	const step = Number(params.get("step"));
	const { state } = useStateMachine();

	const initializePaginationState = useMemo<[number, number]>(() => {
		if (step === 2 || step === 3 || step === 4) {
			return [step - 1, 0]
		}
		return [0, 0]
	}, [step]);

	const [[page, direction], setPage] = useState<[number, number]>(initializePaginationState);

	const onChangePage = useCallback((newPage: number) => {
		setPage((prev) => {
			if (newPage < 0 || newPage >= stageDef.length) return prev
			const currentPage = prev[0]
			return [newPage, newPage > currentPage ? 1 : -1]
		})
	}, [])

	const paginate = useCallback((newDirection: number) => {
		setPage((prev) => {
			const i = prev[0]
			const nextPage =
				newDirection > 0 ? stageDef[i].indexNext : stageDef[i].indexPrev
			if (nextPage < 0 || nextPage >= stageDef.length) return prev
			return [nextPage, newDirection]
		})
	}, [])

	const onBack = () => {
		paginate(-1)
	}

	const onNext = (experienceLevel?: string) => {
		const exitingProfileStage = page === 1
		if (exitingProfileStage && experienceLevel === 'pro' && !state.Checkout.productId) {
			router.push('/signup/applied')
		} else {
			paginate(1)
		}
	}

	const stageDef = [
		{
			component: <CheckoutFormDetails onBack={onBack} onNext={onNext} />,
			indexPrev: 0,
			indexNext: 1,
		},
		{
			component: <CheckoutFormProfile onBack={onBack} onNext={onNext} />,
			indexPrev: 0,
			indexNext: 2,
		},
		{
			component: <CheckoutTermAvailability onBack={onBack} onNext={onNext} />,
			indexPrev: 1,
			indexNext: 3,
		},
		{
			component: <CheckoutFormPayment onBack={onBack} onNext={onNext} />,
			indexPrev: 1,
			indexNext: 4,
		},
	]

	const checkoutStage = useMemo(() => {
		const component = stageDef[page].component

		return (
			<LazyMotion features={domAnimation}>
				<m.div
					key={page}
					animate="center"
					className="w-full"
					custom={direction}
					exit="exit"
					initial="exit"
					transition={{
						y: {
							ease: 'backOut',
							duration: 0.35,
						},
						opacity: { duration: 0.4 },
					}}
					variants={framerTransitions}
				>
					{component}
				</m.div>
			</LazyMotion>
		)
	}, [direction, page, onBack, onNext])

	return (
		<>
			<div className="flex w-full flex-col gap-x-2 md:h-screen md:flex-row">
				<div className="flex-col gap-y-8 shadow-sm dark md:flex md:min-h-screen md:w-[540px] dark:bg-background">
					<div className="flex flex-col items-center px-6 py-6 md:h-screen lg:pb-6 lg:pt-12">
						<CheckoutSidebar
							currentStage={
								isCompleted || isCompletedEarly
									? stageDef.length
									: isError
										? stageDef.length - 1
										: page
							}
							onBack={onBack}
							onChangePage={onChangePage}
							onNext={onNext}
							disabled={(isError || isCompleted || isCompletedEarly) ?? false}
							className="sticky"
						/>
					</div>
				</div>
				<div className="flex w-full p-12 px-6 min-h-screen lg:h-screen lg:overflow-y-auto">
					<div className="mx-auto w-full h-min flex flex-col min-h-full items-center justify-center">
						<section className='w-full h-min flex'>
							<div className="w-full h-min flex flex-col items-center 2xl:max-w-[60%] mx-auto">
								{!isCompleted && !isCompletedEarly && !isError && checkoutStage}
								{isError && <CheckoutCancelled />}
								{isCompleted && <CheckoutCompleted />}
								{isCompletedEarly && <CheckoutCompletedEarly />}
							</div>
						</section>
					</div>
				</div>
				<div className="p-4 md:hidden">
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
			</div>
		</>
	)
}

export default Checkout
