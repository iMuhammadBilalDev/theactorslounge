'use client'

import React from 'react'
import { FormInterest } from '@/features/forms/register-interest'
import type { FormInterestProps } from '@/features/forms/register-interest'

export const FormInterestBlock = (props: FormInterestProps) => {
	return <FormInterest {...props} />
}

FormInterestBlock.displayName = 'FormInterestBlock'
