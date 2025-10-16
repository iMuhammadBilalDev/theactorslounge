'use client'

import React from 'react'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { FaChevronRight } from 'react-icons/fa'
import { useStateMachine } from 'little-state-machine'

const CheckoutCompletedEarly = React.forwardRef<
	HTMLFormElement,
	React.HTMLAttributes<HTMLFormElement>
>(() => {
	const { state } = useStateMachine()

	return (
		<div className="flex flex-col items-start">
			<h1 className="mb-6 text-3xl text-success-600">
				Thank you {state.Checkout.firstName || ''} for applying to join The
				Actor's Lounge!
			</h1>
			{state.Checkout.termTitle && (
				<p className="font-bold">{state.Checkout.termTitle}</p>
			)}
			<p>
				Because you have specified that you have prior experience, the next step
				is for us to review the information you have provided so that we can
				place you on the right course for you.
			</p>
			<p>
				We will be in touch very shortly and look forward to completing your
				enrolment as soon as possible.
			</p>
			<p>
				In the meantime, should you have any questions please don't hesitate to
				contact us at{' '}
				<a href="mailto:act@theactorslounge.co.uk">act@theactorslounge.co.uk</a>
				.
			</p>
			<div className="col-span-2 mx-auto mt-8 flex w-full items-center justify-center gap-x-4 lg:mx-0">
				<Button href="/" as={Link} color="primary" radius="sm" variant="solid">
					Return to home page
					<FaChevronRight size={12} />
				</Button>
			</div>
		</div>
	)
})

CheckoutCompletedEarly.displayName = 'CheckoutCompletedEarly'

export default CheckoutCompletedEarly
