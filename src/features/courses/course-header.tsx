import type { BlockBaseProps } from '@/features/blocks/base.types'
import type { Course as CourseType } from '@/lib/sanity.types'
import React from 'react'

interface Props extends CourseType, BlockBaseProps {}

export type CourseHeaderProps = React.ComponentPropsWithoutRef<'header'> &
	Partial<Props>

export const CourseHeader = (propsIn: CourseHeaderProps) => {
	const defaultContent =
		propsIn.useDefaultContent === true ? CourseHeaderDefaults : {}
	const props = {
		...propsIn,
		...defaultContent,
	} as Props
	return (
		<>
			{props.title && <h1>{props.title}</h1>}
			{props.intro && (
				<ul className="pl-5 text-xl mb-0">
					{props.intro
						.split(/-|\*\*\*/)
						.map(
							(item, index) =>
								item.trim() && <li key={index}>{item.trim()}</li>,
						)}
				</ul>
			)}
		</>
	)
}

export const CourseHeaderDefaults: CourseHeaderProps = {}

CourseHeader.displayName = 'CourseHeader'
