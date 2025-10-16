'use client'

import React from 'react'
import { FormInterestThankYou } from '@/features/forms/register-interest'
import type { FormInterestProps } from '@/features/forms/register-interest'

export const FormInterestThankYouBlock = (props: FormInterestProps) => {
	return <FormInterestThankYou {...props} />
}

FormInterestThankYouBlock.displayName = 'FormInterestThankYouBlock'
