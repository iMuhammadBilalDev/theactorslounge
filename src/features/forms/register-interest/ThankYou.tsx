'use client'

import React, { Suspense } from 'react'
import type { BlockBaseProps } from '@/features/blocks/base.types'
import { FormSuccessMessage } from './FormSuccessMessage'
import { FormErrorMessage } from './FormErrorMessage'
import type { FormInterest as FormInterestType } from '@/lib/sanity.types'
import { Container } from '@/ui/container'
import { useSearchParams } from 'next/navigation'

export interface FormInterestProps
	extends React.ComponentPropsWithoutRef<'section'>,
		Partial<FormInterestType>,
		BlockBaseProps {}

const ThankYou = (props: FormInterestProps) => {
	const { heading, feedbackSuccess, feedbackError } = {
		...props,
	} as FormInterestProps

	const searchParams = useSearchParams()
	const isError: boolean = searchParams.has('error')

	return (
		<Container theme={props.theme} verticalPadding="tight">
			<div className="mx-auto max-w-2xl xl:py-24">
				<div className="mb-12">{heading && <h2>{heading}</h2>}</div>

				<div className="md:text-md mt-4">
					{!isError && <FormSuccessMessage feedbackSuccess={feedbackSuccess} />}
					{isError && <FormErrorMessage feedbackError={feedbackError} />}
				</div>
			</div>
		</Container>
	)
}

export const FormInterestThankYou = (props: FormInterestProps) => {
	return (
		<Suspense>
			<ThankYou {...props} />
		</Suspense>
	)
}
