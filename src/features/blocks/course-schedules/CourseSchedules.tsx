import React from 'react'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { buildImage, buildLink } from '@/util'
import type {
	CourseSchedule as CourseScheduleType,
	Link as LinkType,
} from '@/lib/sanity.types'
import type { ImageProps } from '@nextui-org/image'
import { Image } from '@nextui-org/image'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import {
	FaArrowCircleRight,
	FaCalendarAlt,
	FaClock,
	FaMapMarkerAlt,
} from 'react-icons/fa'

interface Props extends BlockBaseProps {
	subtitle?: string
	heading: string
	description: string
	items: CourseScheduleType[]
}

export type CourseSchedulesBlockProps =
	React.ComponentPropsWithoutRef<'section'> & Partial<Props>

export const CourseSchedulesBlock = (props: CourseSchedulesBlockProps) => {
	const defaultContent =
		props.useDefaultContent === true ? CardGridDefaults : {}
	const { subtitle, heading, description, items } = {
		...defaultContent,
		...props,
	} as Props

	return (
		<Container theme={props.theme} paddingTop="pt-16" paddingBottom="pb-16">
			{(heading || subtitle || description) && (
				<div className="block-header">
					{subtitle && <span className="subtitle">{subtitle}</span>}
					<h2>{heading}</h2>
					<p>{description}</p>
				</div>
			)}
			<div className="flex flex-col gap-y-8">
				{items.map((item, index) => (
					<CourseAdvert
						// @ts-expect-error (Custom Groq response obj doesn't match Sanity-generated type)
						title={item.title}
						// @ts-expect-error
						description={item.description}
						// @ts-expect-error
						image={item.image}
						price={item.price}
						startDate={item.startDate}
						duration={item.duration}
						daysTimes={item.daysTimes}
						courseLink={item.courseLink}
						venue={item.venue}
						key={`course-${index}`}
					/>
				))}
			</div>
		</Container>
	)
}

interface CourseAdvertProps {
	title: string
	image?: ImageProps
	description?: string
	price?: string
	startDate?: string
	duration?: string
	daysTimes?: string
	courseLink?: LinkType
	venue?: string
	key?: string
}

const CourseAdvert = ({
	title,
	image,
	description,
	price,
	startDate,
	duration,
	daysTimes,
	courseLink,
	venue,
	key,
}: CourseAdvertProps) => (
	<div
		className="flex flex-col gap-6 rounded-md border border-butterscotch-600 bg-white p-6 light-alt:bg-sand-800 lg:grid lg:grid-cols-6 lg:gap-x-8"
		key={key}
	>
		<div className="col-span-6">
			<div className="flex flex-col gap-6 sm:flex-row">
				<Image src={buildImage(image)?.url()} className="sm:max-w-60" />
				<div>
					{title && <h3>{title}</h3>}
					{description && (
						<ul className="pl-5 mb-5">
							{description
								.split(/-|\*\*\*/)
								.map(
									(item, index) =>
										item.trim() && <li key={index}>{item.trim()}</li>,
								)}
						</ul>
					)}
					<div className="flex md:items-center flex-col-reverse md:flex-row gap-4">
						{courseLink && (
							// @ts-ignore (buildLink props)
							<Button
								{...buildLink(courseLink)}
								as={Link}
								color="primary"
								radius="sm"
							>
								{courseLink.label || 'Read more & Apply'}
							</Button>
						)}
						{price && (
							<div className="text-sm font-semibold text-primary">
								{price.replace(/^Only\s/, '')}
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	</div>
)

export const CardGridDefaults: CourseSchedulesBlockProps = {
	// 	subtitle: 'Subtitle',
	// 	heading: 'Heading',
	// 	description: 'Description',
	// 	fillerText: 'Filler text',
	// 	cardType: 'Card',
	// 	ensureGridFilled: false,
	// 	numColumns: 3,
	// 	// items: [
	// 	// 	{
	// 	// 		image: {
	// 	// 			src: '/placeholder/placeholder-location-1.jpg',
	// 	// 			alt: 'Placeholder image 1',
	// 	// 		},
	// 	// 		title: 'Title 1',
	// 	// 		description: 'Description 1',
	// 	// 		linkURL: '#',
	// 	// 	},
	// 	// 	{
	// 	// 		image: {
	// 	// 			src: '/placeholder/placeholder-location-2.jpg',
	// 	// 			alt: 'Placeholder image 2',
	// 	// 		},
	// 	// 		title: 'Title 2',
	// 	// 		description: 'Description 2',
	// 	// 		linkURL: '#',
	// 	// 	},
	// 	// 	{
	// 	// 		image: {
	// 	// 			src: '/placeholder/placeholder-location-3.jpg',
	// 	// 			alt: 'Placeholder image 3',
	// 	// 		},
	// 	// 		title: 'Title 3',
	// 	// 		description: 'Description 3',
	// 	// 		linkURL: '#',
	// 	// 	},
	// 	// ],
}

CourseSchedulesBlock.displayName = 'CourseSchedulesBlock'
