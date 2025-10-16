'use client'

import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { Image } from '@nextui-org/image'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { buildImage, buildLink } from '@/util'
import { PortableText } from '@portabletext/react'
import type { PortableTextBlock } from 'next-sanity'
import { clsx } from 'clsx'
import { Splide, SplideSlide } from '@splidejs/react-splide'
import '@splidejs/react-splide/css'

interface Props extends BlockBaseProps {
	subtitle: string
	heading: string
	content: PortableTextBlock[]
	buttonPrimary: any
	buttonSecondary: any
	images: any[]
	_key?: string
}

export type FeatureLargeBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const FeatureLargeBlock = (props: FeatureLargeBlockProps) => {
	const defaultContent =
		props.useDefaultContent === true ? FeatureLargeDefaults : {}
	const { subtitle, heading, content, buttonPrimary, buttonSecondary, images } =
		{ ...defaultContent, ...props } as Props

	const imagesFirstRow = images.slice(0, 4)
	const imagesSecondRow = images.slice(4, 8)

	// Patron page carousel
	if (props._key === '6f03336611a4') {
		const splideOptions = {
			type: 'fade',
			arrows: false,
			pagination: false,
			autoplay: true,
			speed: 700,
			interval: 4000,
		}
		return (
			<div
				className={clsx(
					'flex flex-col gap-y-8 overflow-x-hidden bg-background py-8 md:py-16',
					props.theme,
				)}
			>
				<Container className="py-0 pb-0 pt-0 md:py-0 md:pb-0 md:pt-0 lg:py-0 lg:pb-0 lg:pt-0">
					<div className="grid grid-cols-1 gap-x-16 gap-y-4 md:grid-cols-2 md:gap-y-16 items-center">
						<div>
							<Splide options={splideOptions}>
								{images?.map((image) => (
									<SplideSlide key={image._key}>
										<Image
											src={buildImage(image)?.url()}
											alt={image.alt || 'Image'}
											radius="none"
											className="h-full w-full rounded object-cover"
										/>
									</SplideSlide>
								))}
							</Splide>
						</div>
						<div>
							<AnimatedWrapper direction="up" distance="short">
								{subtitle && <span className="subtitle">{subtitle}</span>}
								{heading && <h2>{heading}</h2>}
							</AnimatedWrapper>
							<AnimatedWrapper direction="up" distance="short">
								{content && (
									<div className="md:text-md">
										<PortableText value={content} />
									</div>
								)}
								<div className="mt-6 flex gap-x-4 md:mt-8">
									{buttonPrimary && (
										// @ts-ignore (buildLink props)
										<Button
											{...buildLink(buttonPrimary)}
											as={Link}
											color="primary"
											radius="sm"
											variant="solid"
										>
											{buttonPrimary.label || 'Read more'}
										</Button>
									)}
									{buttonSecondary && (
										// @ts-ignore (buildLink props)
										<Button
											{...buildLink(buttonSecondary)}
											as={Link}
											color="primary"
											radius="sm"
											variant="bordered"
										>
											{buttonSecondary.label || 'Read more'}
										</Button>
									)}
								</div>
							</AnimatedWrapper>
						</div>
					</div>
				</Container>
			</div>
		)
	}

	return (
		<div
			className={clsx(
				'flex flex-col gap-y-8 overflow-x-hidden bg-background py-16',
				props.theme,
			)}
		>
			<Container className="py-0 pb-0 pt-0 md:py-0 md:pb-0 md:pt-0 lg:py-0 lg:pb-0 lg:pt-0">
				<div className="grid grid-cols-1 gap-x-20 gap-y-2 md:grid-cols-2 md:gap-y-16">
					<div>
						<AnimatedWrapper direction="up" distance="short">
							{subtitle && <span className="subtitle">{subtitle}</span>}
							{heading && <h2>{heading}</h2>}
						</AnimatedWrapper>
					</div>
					<div>
						<AnimatedWrapper direction="up" distance="short">
							{content && (
								<div className="md:text-md">
									<PortableText value={content} />
								</div>
							)}
							<div className="mt-6 flex gap-x-4 md:mt-8">
								{buttonPrimary && (
									// @ts-ignore (buildLink props)
									<Button
										{...buildLink(buttonPrimary)}
										as={Link}
										color="primary"
										radius="sm"
										variant="solid"
									>
										{buttonPrimary.label || 'Read more'}
									</Button>
								)}
								{buttonSecondary && (
									// @ts-ignore (buildLink props)
									<Button
										{...buildLink(buttonSecondary)}
										as={Link}
										color="primary"
										radius="sm"
										variant="bordered"
									>
										{buttonSecondary.label || 'Read more'}
									</Button>
								)}
							</div>
						</AnimatedWrapper>
					</div>
				</div>
			</Container>
			<div className="flex flex-col gap-y-4">
				<div className="grid w-full grid-cols-2 gap-4 overflow-hidden px-[5%] md:-ml-[10%] md:w-[120%] md:grid-cols-4 md:px-0">
					{imagesFirstRow &&
						imagesFirstRow.map((image, index) => (
							<div key={index} className="aspect-square">
								<AnimatedWrapper direction="up" className="h-full">
									<Image
										src={buildImage(image)?.url()}
										alt={image.alt || 'Image'}
										radius="none"
										className="h-full object-cover"
										classNames={{
											wrapper: 'h-full',
										}}
									/>
								</AnimatedWrapper>
							</div>
						))}
				</div>
				<div className="hidden w-full grid-cols-2 gap-4 overflow-hidden px-[5%] md:-ml-[5%] md:grid md:w-[120%] md:grid-cols-4 md:px-0">
					{imagesSecondRow &&
						imagesSecondRow.map((image, index) => (
							<div key={index} className="aspect-square">
								<AnimatedWrapper direction="up" className="h-full">
									<Image
										src={buildImage(image)?.url()}
										alt={image.alt || 'Image'}
										radius="none"
										className="h-full object-cover"
										classNames={{
											wrapper: 'h-full',
										}}
									/>
								</AnimatedWrapper>
							</div>
						))}
				</div>
			</div>
		</div>
	)
}

export const FeatureLargeDefaults: FeatureLargeBlockProps = {
	subtitle: 'Tagline',
	heading: 'Medium length section heading goes here',
	// content: [
	// 	{
	// 		type: 'paragraph',
	// 		children: [
	// 			{
	// 				text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.',
	// 			},
	// 		],
	// 	},
	// ],
	images: [
		{
			src: '/path/to/image1.jpg',
			alt: 'Image 1',
		},
		{
			src: '/path/to/image2.jpg',
			alt: 'Image 2',
		},
		{
			src: '/path/to/image3.jpg',
			alt: 'Image 3',
		},
		{
			src: '/path/to/image4.jpg',
			alt: 'Image 4',
		},
		{
			src: '/path/to/image5.jpg',
			alt: 'Image 5',
		},
		{
			src: '/path/to/image6.jpg',
			alt: 'Image 6',
		},
	],
}

FeatureLargeBlock.displayName = 'FeatureLargeBlock'
