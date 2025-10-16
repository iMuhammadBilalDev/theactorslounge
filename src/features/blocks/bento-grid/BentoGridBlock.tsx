import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { Card } from '@/ui/card'
import { CardHorizontal } from '@/ui/card-horizontal'
import { buildImages, buildLink } from '@/util'
import type {
	BentoGrid as BentoGridType,
	Card as CardType,
} from '@/lib/sanity.types'

interface Props extends BentoGridType, BlockBaseProps {}

export type BentoGridProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const BentoGridBlock = (propsIn: BentoGridProps) => {
	const defaultContent =
		propsIn.useDefaultContent === true ? BentoGridDefaults : {}
	const props = {
		...defaultContent,
		...propsIn,
	} as Props

	let cards: CardType[] = []
	if (props.items && props.items.length > 0) {
		cards = buildImages(props.items) as CardType[]
	}
	const cardBig = cards.length > 0 ? cards[0] : null
	const cardsSmall = cards.length > 1 ? cards.slice(1) : []

	return (
		<Container theme={props.theme}>
			<div className="container">
				<div className="block-header">
					{props.subtitle && <span className="subtitle">{props.subtitle}</span>}
					{props.heading && <h2>{props.heading}</h2>}
					{props.description && <p>{props.description}</p>}
				</div>
				<div className="grid grid-cols-1 gap-6 md:gap-8">
					<div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
						{cardBig && (
							<div className="order-first flex flex-col items-stretch lg:order-none lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3">
								<Card
									subtitle={cardBig.subtitle}
									title={cardBig.title}
									description={cardBig.description}
									// @ts-ignore (TODO: Resolve ts error)
									image={cardBig.image}
									buttonText={cardBig.link?.label || 'Read more'}
									linkURL={buildLink(cardBig.link).href}
									// person={cardBig.person}
									className="h-full"
								/>
							</div>
						)}
						{cardsSmall.map((card, index) => (
							<div
								key={index}
								className="order-last flex flex-col items-stretch lg:order-none"
							>
								<CardHorizontal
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
							</div>
						))}
					</div>
				</div>
			</div>
		</Container>
	)
}

export const BentoGridDefaults: BentoGridProps = {
	subtitle: 'Tagline',
	heading: 'Heading goes here',
	description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	// items: [
	// 	{
	// 		subtitle: 'Tagline',
	// 		image: {
	// 			src: 'https://relume-assets.s3.amazonaws.com/placeholder-image-portrait.svg',
	// 			alt: 'Placeholder image 1',
	// 		},
	// 		title: 'Medium length section heading goes here',
	// 		description:
	// 			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
	// 	},
	// 	{
	// 		subtitle: 'Tagline',
	// 		image: {
	// 			src: 'https://relume-assets.s3.amazonaws.com/placeholder-image-portrait.svg',
	// 			alt: 'Placeholder image 2',
	// 		},
	// 		title: 'Medium length section heading goes here',
	// 		description:
	// 			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
	// 	},
	// 	{
	// 		subtitle: 'Tagline',

	// 		image: {
	// 			src: 'https://relume-assets.s3.amazonaws.com/placeholder-image-landscape.svg',
	// 			alt: 'Placeholder image 3',
	// 		},
	// 		title: 'Medium length section heading goes here',
	// 		description:
	// 			'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.',
	// 	},
	// ],
}

BentoGridBlock.displayName = 'BentoGridBlock'
