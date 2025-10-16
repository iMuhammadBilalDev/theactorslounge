import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import type { ImageProps } from '@nextui-org/image'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import clsx from 'clsx'
import { buildImage } from '@/util/buildImage'

interface Props extends BlockBaseProps {
	subtitle: string
	heading: string
	description: string
	images: ImageProps[]
}

export type GalleryBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const GalleryBlock = (props: GalleryBlockProps) => {
	const defaultContent = props.useDefaultContent === true ? GalleryDefaults : {}
	const { subtitle, heading, description, images } = {
		...defaultContent,
		...props,
	} as Props

	const halfIndex = Math.ceil(images.length / 2)

	return (
		<Container theme={props.theme}>
			{(subtitle || heading || description) && (
				<div className="block-header">
					<AnimatedWrapper direction="up" distance="short">
						{subtitle && <span className="subtitle">{subtitle}</span>}
						{heading && <h2>{heading}</h2>}
						{description && <p>{description}</p>}
					</AnimatedWrapper>
				</div>
			)}
			<div className="gap-x-8 md:columns-2">
				{images.map((image, index) => {
					const direction = index < halfIndex ? 'right' : 'left'
					return (
						<div
							className={clsx('relative inline-block w-full md:my-3 lg:my-4', {
								'pt-[100%]': index % 3 === 0,
								'pt-[66.66%]': index % 3 !== 0,
							})}
							key={index}
						>
							<AnimatedWrapper
								direction={direction}
								className="absolute inset-0 size-full rounded-md"
							>
								<div className="absolute inset-0">
									<img
										src={buildImage(image)?.url()}
										alt={image.alt}
										className="size-full rounded-md object-cover"
									/>
								</div>
							</AnimatedWrapper>
						</div>
					)
				})}
			</div>
		</Container>
	)
}

export const GalleryDefaults: GalleryBlockProps = {
	subtitle: 'Community',
	heading: 'Together and supportive every step of the way',
	description:
		'We pride ourselves on creating a warm and selfless environment for you to strive in',
	images: [
		{
			src: '/placeholder/placeholder-4.jpg',
			alt: 'Placeholder image 1',
		},
		{
			src: '/placeholder/placeholder-6.jpg',
			alt: 'Placeholder image 2',
		},
		{
			src: '/placeholder/placeholder-5.jpg',
			alt: 'Placeholder image 3',
		},
		{
			src: '/placeholder/placeholder-7.jpg',
			alt: 'Placeholder image 4',
		},
	],
}
