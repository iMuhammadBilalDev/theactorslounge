import React from 'react'
import { Container } from '@/ui/container'
import { Card } from '@/ui/card'
import type { CardProps } from '@/ui/card'
import { CardHorizontal } from '@/ui/card-horizontal'
import { CardFiller } from '@/ui/card-filler'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { buildImages, buildLink } from '@/util'
import type { Card as CardType } from '@/lib/sanity.types'

interface Props extends BlockBaseProps {
	subtitle?: string
	heading: string
	description: string
	items: CardType[]
	fillerText?: string
	cardType?: 'Card' | 'CardHorizontal'
	ensureGridFilled?: boolean
	numColumns?: number
}

export type CardGridBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const CardGridBlock = (props: CardGridBlockProps) => {
	const defaultContent =
		props.useDefaultContent === true ? CardGridDefaults : {}
	const {
		subtitle,
		heading,
		description,
		items,
		fillerText,
		cardType = 'Card',
		ensureGridFilled = false,
		numColumns = 3,
	} = {
		...defaultContent,
		...props,
	} as Props

	const CardComponent = cardType === 'Card' ? Card : CardHorizontal

	let cards: CardType[] = []
	if (items && items.length > 0) {
		cards = buildImages(items) as CardType[]
	}

	let numCols = numColumns
	let needsFillerCard = false

	if (ensureGridFilled) {
		const numItems = items.length
		if (numItems % numCols === 0) {
			needsFillerCard = false
		} else if ((numItems + 1) % numCols === 0) {
			needsFillerCard = true
		} else {
			numCols = 2
			if (numItems % 2 !== 0) {
				needsFillerCard = true
			}
		}
	}

	return (
		<Container theme={props.theme}>
			{(heading || subtitle || description) && (
				<AnimatedWrapper direction="up" distance="short">
					<div className="block-header">
						{subtitle && <span className="subtitle">{subtitle}</span>}
						<h2>{heading}</h2>
						<p>{description}</p>
					</div>
				</AnimatedWrapper>
			)}
			<div
				className={`grid grid-cols-1 items-start gap-y-6 px-[5%] md:grid-cols-${numCols} md:gap-x-4 lg:grid-cols-${numCols} lg:gap-x-8 lg:gap-y-12 xl:gap-x-12`}
			>
				{cards.map((card, index) => (
					<React.Fragment key={index}>
						<CardComponent
							subtitle={card.subtitle}
							title={card.title}
							description={card.description}
							// @ts-ignore (TODO: Resolve ts error)
							image={card.image}
							buttonText={card.link?.label || 'Read more'}
							linkURL={buildLink(card.link).href}
							// person={card.person}
							className="h-full"
						/>
					</React.Fragment>
				))}
				{ensureGridFilled && needsFillerCard && (
					<React.Fragment key={`filler`}>
						<CardFiller text={fillerText} className="hidden dark md:flex" />
					</React.Fragment>
				)}
			</div>
		</Container>
	)
}

export const CardGridDefaults: CardGridBlockProps = {
	subtitle: 'Subtitle',
	heading: 'Heading',
	description: 'Description',
	fillerText: 'Filler text',
	cardType: 'Card',
	ensureGridFilled: false,
	numColumns: 3,
	// items: [
	// 	{
	// 		image: {
	// 			src: '/placeholder/placeholder-location-1.jpg',
	// 			alt: 'Placeholder image 1',
	// 		},
	// 		title: 'Title 1',
	// 		description: 'Description 1',
	// 		linkURL: '#',
	// 	},
	// 	{
	// 		image: {
	// 			src: '/placeholder/placeholder-location-2.jpg',
	// 			alt: 'Placeholder image 2',
	// 		},
	// 		title: 'Title 2',
	// 		description: 'Description 2',
	// 		linkURL: '#',
	// 	},
	// 	{
	// 		image: {
	// 			src: '/placeholder/placeholder-location-3.jpg',
	// 			alt: 'Placeholder image 3',
	// 		},
	// 		title: 'Title 3',
	// 		description: 'Description 3',
	// 		linkURL: '#',
	// 	},
	// ],
}

CardGridBlock.displayName = 'CardGridBlock'
