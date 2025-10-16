'use client'

import React from 'react'
import { FormTutorRegister, FormTutorRegisterProps } from '@/features/forms/tutor-application/Form'

export const FormTutorRegisterBlock = (props: FormTutorRegisterProps) => {
	return <FormTutorRegister {...props} />
}

FormTutorRegisterBlock.displayName = 'FormTutorRegisterBlock'