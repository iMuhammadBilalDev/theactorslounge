'use client'

import React, { useRef } from 'react'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { Image } from '@nextui-org/image'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { buildImage, buildLink, buildText } from '@/util'
import { useScroll, useTransform, motion } from 'framer-motion'
import { FaArrowCircleRight, FaStreetView } from 'react-icons/fa'
import type { FeatureNew as FeatureNewType } from '@/lib/sanity.types'
import { clsx } from 'clsx'
import { PortableText } from '@portabletext/react'

interface Props extends FeatureNewType, BlockBaseProps {}

export type FeatureBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const FeatureNewBlock = (props: FeatureBlockProps) => {
	const defaultContent = props.useDefaultContent === true ? FeatureDefaults : {}
	const {
		subtitle,
		heading,
		description,
		buttonPrimary,
		buttonSecondary,
		imageMain,
		imagesSecondary,
		textRight,
		secondaryContentType,
		bullets,
		bulletLine,
	} = {
		...defaultContent,
		...props,
	} as Props

	const imageLeft =
		imagesSecondary && imagesSecondary[0] ? imagesSecondary[0] : null
	const imageRight =
		imagesSecondary && imagesSecondary[1] ? imagesSecondary[1] : null

	let imageMainMargin = 'md:mx-[15%]'
	let imageMainAspect = 'md:aspect-[2/3]'
	if (!imageLeft && imageRight) imageMainMargin = 'md:mr-[15%]'
	if (imageLeft && !imageRight) imageMainMargin = 'md:ml-[15%]'
	if (!imageLeft && !imageRight) {
		imageMainMargin = ''
		imageMainAspect = ''
	}

	const scrollSection = useRef<HTMLDivElement>(null)
	const { scrollYProgress } = useScroll({
		target: scrollSection,
		offset: ['start 55%', 'start start'],
	})
	const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

	return (
		<Container theme={props.theme} paddingTop="pt-16" paddingBottom="pb-16">
			<div className="grid grid-cols-1 gap-x-20 gap-y-12 md:gap-y-16 lg:grid-cols-2 lg:items-center">
				<div className={textRight ? 'order-2' : 'order-1'}>
					<AnimatedWrapper direction="up" distance="short">
						{subtitle && <span className="subtitle">{subtitle}</span>}
						{heading && (
							<h2 className="text-3xl md:text-4xl lg:text-5xl">{heading}</h2>
						)}
						{description && (
							<div className="portable">
								<PortableText value={description} />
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
									target={buttonSecondary.label?.toLowerCase().includes('map') ? '_blank' : '_self'}
								>
									{buttonSecondary.label || 'Read more'}
								</Button>
							)}
						</div>
					</AnimatedWrapper>
				</div>
				<div className={textRight ? 'order-1' : 'order-2'}>
					{secondaryContentType === 'images' && (
						<div className="relative flex w-full flex-col gap-y-6 md:flex-row">
							{imageLeft && (
								<div className="order-2 md:absolute md:bottom-[10%] md:left-0 md:right-auto md:top-auto md:z-20 md:order-none md:w-[35%]">
									<AnimatedWrapper direction="right" distance="short">
										<Image
											src={buildImage(imageLeft)?.url()}
											// @ts-expect-error
											alt={imageLeft.alt}
											radius="sm"
										/>
									</AnimatedWrapper>
								</div>
							)}
							{imageMain && (
								<div className={`${imageMainMargin} order-1 w-full`}>
									<AnimatedWrapper direction="up">
										<Image
											src={buildImage(imageMain)?.url()}
											// @ts-expect-error
											alt={imageMain.alt}
											radius="sm"
										/>
									</AnimatedWrapper>
								</div>
							)}
							{imageRight && (
								<div className="order-3 md:absolute md:bottom-auto md:left-auto md:right-0 md:top-[10%] md:z-20 md:order-none md:w-[40%]">
									<AnimatedWrapper direction="left" distance="short">
										<Image
											src={buildImage(imageRight)?.url()}
											// alt={imageRight.alt}
											radius="sm"
										/>
									</AnimatedWrapper>
								</div>
							)}
						</div>
					)}
					{secondaryContentType === 'bullets' && (
						<div className="relative">
							{bulletLine && (
								<div className="absolute left-8 right-auto top-[10%] h-3/4 w-0.5 bg-burgundy-100 md:left-[2.4375rem]">
									<motion.div
										ref={scrollSection}
										className="bg-burgundy-500"
										style={{ height }}
									/>
								</div>
							)}
							{bullets &&
								bullets.map((bullet, index) => (
									<div
										key={index}
										className="grid grid-cols-[max-content_1fr] gap-x-4 lg:gap-x-8"
									>
										<div
											className={clsx(
												'relative flex flex-col items-center justify-start',
												bulletLine ? 'py-6' : 'py-2',
											)}
										>
											<div className="relative z-10 -mt-3 px-2 py-4 md:px-4">
												<FaArrowCircleRight
													size={28}
													className="ml-3 text-burgundy-500 dark:text-white"
												/>
											</div>
										</div>
											<div className={clsx(bulletLine ? 'py-6' : 'py-2')}>
												{bullet.heading && (
													<h3
														className={clsx(
															bullet.description && 'mb-3 md:mb-4',
															!bullet.description && 'mb-0',
														)}
													>
														{bullet.heading}
													</h3>
												)}
											{bullet.description && <p>{bullet.description}</p>}
										</div>
									</div>
								))}
						</div>
					)}
				</div>
			</div>
		</Container>
	)
}

export const FeatureDefaults: FeatureBlockProps = {
	subtitle: 'Learning',
	heading: 'Training and guidance from experienced actors and directors',
}

FeatureNewBlock.displayName = 'FeatureNewBlock'
