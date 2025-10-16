'use client'

import React from 'react'
import { PortableText } from '@portabletext/react'
import type { FormInterestProps } from './Form'

export const FormSuccessMessage: React.FC<FormInterestProps> = ({
	feedbackSuccess,
}) => {
	if (feedbackSuccess) {
		return <PortableText value={feedbackSuccess} />
	}
	return <p>Thank you for submitting the form. We will be in touch shortly.</p>
}
