'use client'

import React from 'react'
import { Container } from '@/ui/container'
import { Card } from '@/ui/card'
import { CardFiller } from '@/ui/card-filler'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { buildImage } from '@/util/buildImage'
import type { School as SchoolProps } from '@/lib/sanity.types'

interface Props extends BlockBaseProps {
	subtitle?: string
	heading: string
	description: string
	schools: SchoolProps[]
	fillerText?: string
	buttonText?: string
}

export type SchoolGridBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const SchoolGridBlock = (props: SchoolGridBlockProps) => {
	const defaultContent =
		props.useDefaultContent === true ? SchoolGridDefaults : {}
	const { subtitle, heading, description, schools, fillerText, buttonText } = {
		...defaultContent,
		...props,
	} as Props

	const items = schools
	let numCols = 3

	return (
		<Container theme={props.theme}>
			<AnimatedWrapper direction="up" distance="short">
				<div className="block-header">
					{subtitle && <span className="subtitle">{subtitle}</span>}
					<h2>{heading}</h2>
					<p>{description}</p>
				</div>
			</AnimatedWrapper>
			<div
				className={`grid grid-cols-1 items-start gap-y-6 px-[5%] md:grid-cols-${numCols} md:gap-x-4 lg:grid-cols-${numCols} lg:gap-x-8 lg:gap-y-12 xl:gap-x-12`}
			>
				{items.map((item, index) => (
					<React.Fragment key={index}>
						<Card
							title={item.city}
							description={item.description}
							image={{
								src: buildImage(item.image)?.maxWidth(700).url(),
								alt: item.city,
							}}
							imageMaxHeight={260}
							buttonText={buttonText || 'Review school'}
							linkURL={'#'} // (TODO: Resolve school URL)
							className="h-full"
						/>
					</React.Fragment>
				))}
				<CardFiller text={fillerText} className="hidden dark md:flex" />
			</div>
		</Container>
	)
}

export const SchoolGridDefaults: SchoolGridBlockProps = {
	subtitle: 'Locations',
	heading: 'Lorem ipsum',
	description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	fillerText: 'Lorem ipsum dolor sit amet',
	schools: [
		{
			image: {
				// @ts-ignore (TODO: Resolve incompatible `src` prop needed for default content)
				src: '/placeholder/placeholder-location-1.jpg',
				alt: 'Placeholder image 1',
			},
			title: 'Location Title',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkURL: '#',
		},
		{
			image: {
				// @ts-ignore (TODO: Resolve incompatible `src` prop needed for default content)
				src: '/placeholder/placeholder-location-2.jpg',
				alt: 'Placeholder image 2',
			},
			title: 'Location Title',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkURL: '#',
		},
		{
			image: {
				// @ts-ignore (TODO: Resolve incompatible `src` prop needed for default content)
				src: '/placeholder/placeholder-location-3.jpg',
				alt: 'Placeholder image 3',
			},
			title: 'Location Title',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkURL: '#',
		},
		{
			image: {
				// @ts-ignore (TODO: Resolve incompatible `src` prop needed for default content)
				src: '/placeholder/placeholder-location-4.jpg',
				alt: 'Placeholder image 4',
			},
			title: 'Location Title',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkURL: '#',
		},
		{
			image: {
				// @ts-ignore (TODO: Resolve incompatible `src` prop needed for default content)
				src: '/placeholder/placeholder-location-5.jpg',
				alt: 'Placeholder image 5',
			},
			title: 'Location Title',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
		},
	],
}

SchoolGridBlock.displayName = 'SchoolGridBlock'
