'use client'

import React from 'react'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import type { School as SchoolProps } from '@/lib/sanity.types'
import type { PortableTextBlock } from 'next-sanity'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { PortableText } from '@portabletext/react'

interface Props extends BlockBaseProps {
	heading: string
	subtitle?: string
	description?: PortableTextBlock
	schools: SchoolProps[]
}

export type SchoolLocationsBlockProps =
	React.ComponentPropsWithoutRef<'section'> & Partial<Props>

export const SchoolLocationsBlock = (props: SchoolLocationsBlockProps) => {
	const { subtitle, heading, description, schools } = props as Props

	return (
		<Container theme={props.theme}>
			<div className="grid grid-cols-1 gap-x-20 gap-y-8 md:gap-y-16 lg:grid-cols-2 lg:items-center">
				<div className="order-1">
					<AnimatedWrapper direction="up" distance="short">
						{subtitle && <span className="subtitle">{subtitle}</span>}
						{heading && (
							<h2 className="text-3xl md:text-4xl lg:text-5xl">{heading}</h2>
						)}
						{description && (
							<div className="md:text-md portable">
								<PortableText value={description} />
							</div>
						)}
					</AnimatedWrapper>
				</div>
				<div className="order-2">
					{schools && (
						<div className="flex flex-wrap gap-4">
							{schools.map((school, index) => {
								return school.url ? (
									<Button
										key={index}
										color="primary"
										radius="md"
										size="lg"
										href={school.url}
										as={Link}
									>
										{school.city}
									</Button>
								) : null
							})}
						</div>
					)}
				</div>
			</div>
		</Container>
	)
}
SchoolLocationsBlock.displayName = 'SchoolLocationsBlock'
