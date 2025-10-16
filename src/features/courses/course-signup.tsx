'use client'

import type { BlockBaseProps } from '@/features/blocks/base.types'
import type { Course as CourseType } from '@/lib/sanity.types'
import { Select, SelectItem } from '@nextui-org/select'
import { Button } from '@nextui-org/button'

interface Props extends CourseType, BlockBaseProps {}

export type CourseSignUpProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const CourseSignUp = (propsIn: CourseSignUpProps) => {
	const defaultContent =
		propsIn.useDefaultContent === true ? CourseSignUpDefaults : {}
	const props = {
		...propsIn,
		...defaultContent,
	} as Props
	return (
		<>
			<div className="bg-background p-6 light-alt">
				<h3 className="mb-6">Sign Up</h3>
				<Select
					// items={props.locations}
					label="Select a location"
					className="mb-6"
					classNames={{
						trigger: 'bg-white data-[hover]:bg-grey-50',
					}}
					listboxProps={{
						itemClasses: {
							base: [
								'data-[hover=true]:bg-grey-100',
								'data-[selectable=true]:focus:bg-grey-100',
							],
						},
					}}
					radius="sm"
				>
					<SelectItem key={`location-1`}>Bristol</SelectItem>
					<SelectItem key={`location-2`}>Cambridge</SelectItem>
					<SelectItem key={`location-3`}>Canterbury</SelectItem>
					<SelectItem key={`location-4`}>Colchester</SelectItem>
					<SelectItem key={`location-5`}>Eastbourne</SelectItem>
					<SelectItem key={`location-6`}>Norwich</SelectItem>
					<SelectItem key={`location-7`}>Stratford-upon-Avon</SelectItem>
				</Select>
				<div className="flex gap-x-6">
					<Button color="primary" radius="sm" variant="solid">
						Sign Up
					</Button>
				</div>
			</div>
		</>
	)
}

export const CourseSignUpDefaults: CourseSignUpProps = {}

CourseSignUp.displayName = 'CourseSignUp'
