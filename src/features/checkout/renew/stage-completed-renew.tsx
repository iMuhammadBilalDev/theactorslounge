'use client'

import React from 'react'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { FaChevronRight } from 'react-icons/fa'
import { useStateMachine } from 'little-state-machine'

const CheckoutRenewCompleted = React.forwardRef<
	HTMLFormElement,
	React.HTMLAttributes<HTMLFormElement>
>(({ className, ...props }, ref) => {
	const { state } = useStateMachine()

	return (
		<div className="flex flex-col items-start">
			{state.Checkout.paymentOption !== 'deposit' && (
				<>
					<h1 className="mb-6 text-3xl text-success-600">
						Thank you for renewing {state.Checkout.firstName || ''}!
					</h1>
					{state.Checkout.termTitle && (
						<p className="font-bold">{state.Checkout.termTitle}</p>
					)}
					<p>
						We are delighted you will be continuing at our school in
						{state.Checkout.classLocation
							? ` ${state.Checkout.classLocation}`
							: ''}{' '}
						and we cannot wait to see you again very soon.
					</p>
				</>
			)}
			{state.Checkout.paymentOption === 'deposit' && (
				<>
					<h1 className="mb-6 text-3xl text-success-600">
						You have reserved your place!
					</h1>
					{state.Checkout.termTitle && (
						<p className="font-bold">{state.Checkout.termTitle}</p>
					)}
					<p>
						We are delighted {state.Checkout.firstName || ''} you have chosen to
						continue at The Actor's Lounge in
						{state.Checkout.classLocation
							? ` ${state.Checkout.classLocation}`
							: ''}{' '}
						and we cannot wait to see you again very soon.
					</p>
				</>
			)}
			{/* <p>
				The term starts on the{' '}
				{state.Checkout.termStartDate ? (
					`${state.Checkout.termStartDate[0].toLowerCase()}${state.Checkout.termStartDate.substring(1)}`
				) : (
					<></>
				)}
				.
			</p> */}
			<p>
				We will be in touch closer to the start of the term to confirm all the
				relevant details.
			</p>
			<p>
				In the meantime, should you have any questions please don't hesitate to
				contact us at{' '}
				<a href="mailto:act@theactorslounge.co.uk">act@theactorslounge.co.uk</a>
				.
			</p>

			<p>See you again soon!</p>
			{state.Checkout.paymentOption === 'deposit' &&
				state.Checkout.termPriceRemainingFormatted && (
					<div className="mb-6 flex flex-col border border-butterscotch-600 p-6 text-xs">
						<p className="mb-3 font-bold">Remaining Balance</p>
						<p className="mb-0">
							Your payment card will be charged the remaining balance of{' '}
							{state.Checkout.termPriceRemainingFormatted} on{' '}
							{state.Checkout.termBalanceDueDate} to complete your enrolment.
							Please get in touch via the email address above should any issues
							arise.
						</p>
					</div>
				)}
			{state.Checkout.paymentOption === 'instalments' &&
				state.Checkout.termPriceRemainingFormatted && (
					<div className="flex flex-col border border-butterscotch-600 p-6">
						<p className="mb-2 text-sm font-bold">Payment Schedule</p>
						<p className="mb-2 text-xs">
							Your payment card will be further charged as follows:
						</p>
						<dl className="mb-2 grid w-full grid-cols-[repeat(2,auto)] gap-x-4 text-xs">
							<dt>{state.Checkout.instalmentTwoDate}</dt>
							<dd>{state.Checkout.termPriceInstalmentFormatted}</dd>
							<dt>{state.Checkout.instalmentThreeDate}</dt>
							<dd>{state.Checkout.termPriceInstalmentFormatted}</dd>
						</dl>
						<p className="mb-0 text-xs">
							Please get in touch via the email address above with any queries.
						</p>
					</div>
				)}
			<div className="col-span-2 mx-auto mt-8 flex w-full items-center justify-center gap-x-4 lg:mx-0">
				<Button href="/" as={Link} color="primary" radius="sm" variant="solid">
					Return to home page
					<FaChevronRight size={12} />
				</Button>
			</div>
		</div>
	)
})

CheckoutRenewCompleted.displayName = 'CheckoutRenewCompleted'

export default CheckoutRenewCompleted
