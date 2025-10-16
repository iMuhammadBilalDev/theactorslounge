import React, { forwardRef } from 'react'
import { Input } from '@nextui-org/input'
import type { InputProps } from '@nextui-org/input'
import { useFormContext } from 'react-hook-form'

interface FormInputProps extends InputProps {
	name: string
	label: string
	required?: boolean
}

const inputStyleProps: Pick<InputProps, 'labelPlacement' | 'classNames'> = {
	labelPlacement: 'outside',
	classNames: {
		label: 'group-data-[filled-within=true]:text-default-700',
	},
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
	({ name, label, required, ...props }, ref) => {
		const {
			register,
			formState: { errors },
		} = useFormContext()

		return (
			<Input
				label={label}
				isRequired={required}
				errorMessage={errors?.[name] ? 'Required' : undefined}
				isInvalid={!!errors?.[name]}
				{...register(name, { required })}
				{...inputStyleProps}
				{...props}
				ref={ref} // Attach the forwarded ref here
			/>
		)
	},
)

FormInput.displayName = 'FormInput'
