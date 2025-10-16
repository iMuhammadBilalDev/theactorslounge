'use client'

import { Container } from '@/ui/container'
import { CardHorizontal } from '@/ui/card-horizontal'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import React from 'react'
import { UserProps } from '@nextui-org/user'

interface ImageProps {
	src: string
	alt?: string
}

interface CardProps {
	image: ImageProps
	title: string
	description?: string
	category?: string
	linkUrl?: string
	buttonText?: string
	user?: UserProps
}

interface Props extends BlockBaseProps {
	subtitle?: string
	heading: string
	description: string
	items: CardProps[]
}

export type PostGridBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const PostGridBlock = (props: PostGridBlockProps) => {
	const defaultContent =
		props.useDefaultContent === true ? PostGridDefaults : {}
	const { subtitle, heading, description, items } = {
		...defaultContent,
		...props,
	} as Props

	const maxItems = items.slice(0, 4) // Limit to 4 items

	return (
		<Container theme={props.theme}>
			<AnimatedWrapper direction="up" distance="short">
				<div className="block-header">
					{subtitle && <span className="subtitle">{subtitle}</span>}
					<h2>{heading}</h2>
					<p>{description}</p>
				</div>
			</AnimatedWrapper>
			<div className="grid grid-cols-1 items-start gap-y-6 px-[5%] lg:gap-x-8 lg:gap-y-12 xl:grid-cols-2 xl:gap-x-12">
				{maxItems.map((item, index) => (
					<React.Fragment key={index}>
						<CardHorizontal
							title={item.title}
							description={item.description}
							subtitle={item.category}
							image={item.image}
							buttonText={item.buttonText || 'Read more'}
							linkURL={item.linkUrl}
							person={item.user}
							className="h-full"
						/>
					</React.Fragment>
				))}
			</div>
		</Container>
	)
}

export const PostGridDefaults: Props = {
	subtitle: 'Community',
	heading: 'Acting insights from our blog',
	description: 'Stay updated with the latest news and articles.',
	items: [
		{
			image: {
				src: '/placeholder/placeholder-post-1.jpg',
				alt: 'Post image 1',
			},
			title: '3 tips for handling your nerves before a performance',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkUrl: '#',
			category: 'Technique',
			user: {
				name: 'Jane Blogs',
				description: '11 Jan 2024 - 5 min read',
				isFocusable: true,
				avatarProps: {
					src: '/placeholder/placeholder-avatar-1.png',
					size: 'sm',
				},
				classNames: {
					base: 'user-base-class',
					wrapper: 'user-wrapper-class',
					name: 'user-name-class',
					description: 'user-description-class',
				},
			},
		},
		{
			image: {
				src: '/placeholder/placeholder-post-2.jpg',
				alt: 'Post image 2',
			},
			title: 'Post Title 2',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkUrl: '#',
			category: 'Insight',
			user: {
				name: 'Jane Blogs',
				description: '11 Jan 2024 - 5 min read',
				isFocusable: true,
				avatarProps: {
					src: '/placeholder/placeholder-avatar-2.png',
					size: 'sm',
				},
				classNames: {
					base: 'user-base-class',
					wrapper: 'user-wrapper-class',
					name: 'user-name-class',
					description: 'user-description-class',
				},
			},
		},
		{
			image: {
				src: '/placeholder/placeholder-post-3.jpg',
				alt: 'Post image 3',
			},
			title: 'Post Title 3',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkUrl: '#',
			category: 'Observation',
			user: {
				name: 'Jane Blogs',
				description: '11 Jan 2024 - 5 min read',
				isFocusable: true,
				avatarProps: {
					src: '/placeholder/placeholder-avatar-3.png',
					size: 'sm',
				},
				classNames: {
					base: 'user-base-class',
					wrapper: 'user-wrapper-class',
					name: 'user-name-class',
					description: 'user-description-class',
				},
			},
		},
		{
			image: {
				src: '/placeholder/placeholder-post-4.jpg',
				alt: 'Post image 4',
			},
			title: 'Post Title 4',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
			linkUrl: '#',
			category: 'Technique',
			user: {
				name: 'Joe Blogs',
				description: '11 Jan 2024 - 5 min read',
				isFocusable: true,
				avatarProps: {
					src: '/placeholder/placeholder-avatar-4.png',
					size: 'sm',
				},
				classNames: {
					base: 'user-base-class',
					wrapper: 'user-wrapper-class',
					name: 'user-name-class',
					description: 'user-description-class',
				},
			},
		},
	],
}

PostGridBlock.displayName = 'PostGridBlock'
