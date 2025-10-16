'use client'

import React from 'react'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { FaChevronLeft } from 'react-icons/fa'

const CheckoutCancelled = React.forwardRef<
	HTMLFormElement,
	React.HTMLAttributes<HTMLFormElement>
>(({ className, ...props }, ref) => {
	return (
		<div className="flex flex-col items-start">
			<h1 className="mb-6 text-3xl text-danger">
				We were not able to complete your enrolment
			</h1>
			<p>
				Sorry, but it seems that processing your payment was not successful.
			</p>
			<p>
				We would like to encourage you to try again. If the problem persists,
				please contact us at{' '}
				<a href="mailto:act@theactorslounge.co.uk">act@theactorslounge.co.uk</a>{' '}
				and we will endeavour to help as swiftly as possible.
			</p>
			<div className="col-span-2 mx-auto mt-8 flex w-full items-center justify-center gap-x-4 lg:mx-0">
				<Button
					href="/signup?step=3"
					as={Link}
					color="primary"
					radius="sm"
					variant="solid"
				>
					<FaChevronLeft size={12} />
					Try again
				</Button>
			</div>
		</div>
	)
})

CheckoutCancelled.displayName = 'CheckoutCancelled'

export default CheckoutCancelled
