import { MdOutlineChevronRight } from 'react-icons/md'
import { Image } from '@nextui-org/image'
import type { ImageProps } from '@nextui-org/image'
import { Link } from '@nextui-org/link'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { User, UserProps } from '@nextui-org/user'
import { Chip } from '@nextui-org/chip'
import React from 'react'
import { Button } from '@nextui-org/button'

interface Props {
	subtitle?: string
	title: string
	image?: ImageProps
	imageMaxHeight?: number
	description: string | React.ReactNode
	person?: UserProps
	buttonText?: string
	linkURL?: string
}

export type CardProps = React.ComponentPropsWithoutRef<'div'> & Partial<Props>

export const Card = (props: CardProps) => {
	const {
		subtitle,
		title,
		image,
		imageMaxHeight,
		description,
		person,
		buttonText,
		linkURL,
	} = props

	const imageStyleProps = imageMaxHeight
		? { maxHeight: imageMaxHeight }
		: undefined

	const cardContent = (
		<div className="light-alt:bg-sand-800 h-full w-full select-none flex-col items-start justify-between rounded-md">
			{image && image.src && (
				<AnimatedWrapper style={imageStyleProps} className="overflow-hidden">
					<div className="h-[260px] overflow-hidden md:h-[160px] lg:h-[260px]">
						<Image
							src={`${image.src}?h=600`}
							alt={image.alt}
							radius="none"
							className="h-full w-full object-cover rounded-small"
							removeWrapper={true}
						/>
					</div>
				</AnimatedWrapper>
			)}
			<div className="h-full w-full py-4">
				{subtitle && <span className="subtitle">{subtitle}</span>}
				<h3 className="mt-4 no-underline">{title}</h3>
				{typeof description === 'string' ? (
					<p className="mb-2 text-sm text-foreground">{description}</p>
				) : (
					<>{description}</>
				)}
				{person && (
					<User
						name={person.name}
						description={person.description}
						avatarProps={person.avatarProps}
						className="mt-4 justify-start text-foreground"
					/>
				)}
				{linkURL && (
					<div className="flex items-center">
						<span className="text-sm text-primary">
							{buttonText || 'Read more'}
						</span>
						<MdOutlineChevronRight className="ml-1" />
					</div>
				)}
			</div>
		</div>
	)

	return linkURL ? (
		<Link
			href={linkURL}
			className="flex h-full w-full hover:no-underline"
			color="primary"
		>
			{cardContent}
		</Link>
	) : (
		cardContent
	)
}
