'use client'

import React from 'react'
import { PortableText } from '@portabletext/react'
import type { FormTutorRegisterProps } from './Form'

export const FormErrorMessage: React.FC<FormTutorRegisterProps> = ({
	feedbackError,
}) => {
	if (feedbackError) {
		return <PortableText value={feedbackError} />
	}
	return (
		<p>
			Sorry, an error has occurred with processing the form. Please try again.
		</p>
	)
}
