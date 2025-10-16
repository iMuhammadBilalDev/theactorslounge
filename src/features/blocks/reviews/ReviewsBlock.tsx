import React from 'react'
import { Container } from '@/ui/container'
import { CardReview } from '@/ui/card-review'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { fetchAllReviews } from './reviews.actions'
import type { ReviewsBlockProps } from './reviews.types'
import { Image } from '@nextui-org/image'
import Link from 'next/link'
import { BiSolidStar } from 'react-icons/bi'

export async function ReviewsBlock(props: ReviewsBlockProps) {
	const { heading, paragraph, filter, tags, theme, selectedReviews } = props

	let displayedReviews = selectedReviews

	if (!selectedReviews?.length) {
		// Fetch all reviews server-side if no hand-picked reviews are available
		const allReviews = await fetchAllReviews()

		// Filter all reviews if the filter flag is set
		const filteredReviews = filter
			? allReviews.filter((review) =>
					review?.tags?.some((reviewTag) =>
						// @ts-expect-error (TODO: resolve reference document prop `_id`)
						tags?.some((filterTag) => filterTag._ref === reviewTag._id),
					),
				)
			: allReviews

		// Limit the number of reviews to 3
		// @ts-expect-error (TODO: Resolve TS error)
		displayedReviews = filteredReviews.slice(0, 3)
	}

	return (
		<Container theme={theme}>
			{(heading || paragraph) && (
				<AnimatedWrapper direction="up" distance="short">
					<div className="block-header">
						{heading && (
							<div className="flex flex-col-reverse md:flex-row md:items-end md:justify-between md:gap-x-4 gap-y-2">
								<h2 className="text-left flex-1">{heading}</h2>
								<Link
									href="https://www.google.com/search?q=the+actors+lounge&oq=the+actors+lounge+&gs_lcrp=EgZjaHJvbWUyCggAEEUYFhgeGDkyBwgBEAAYgAQyBggCEEUYOzIGCAMQRRg7MgcIBBAAGIAEMgcIBRAAGIAEMgYIBhBFGD0yBggHEEUYPdIBCTE5MDE3ajBqNKgCALACAQ&sourceid=chrome&ie=UTF-8#lrd=0x47decbf13d0a457f:0x2966f0bc28a148c4,1,,,,"
									target="_blank"
									className="flex-1 flex items-center md:justify-end gap-x-4 hover:no-underline md:mb-5"
								>
									<div className="flex items-center gap-2 text-center hover:no-underline">
										<Image
											src="/images/google-logo.svg"
											alt="Google"
											radius="none"
											width={120}
											removeWrapper={true}
										/>
										<p className="mb-0 font-semibold text-lg">Reviews</p>
									</div>
									<div className="flex items-center gap-1 text-center">
										{Array(5)
											.fill(null)
											.map((_, starIndex) => (
												<BiSolidStar
													key={starIndex}
													className="size-6 text-gold-600 dark:text-gold-500"
												/>
											))}
									</div>
								</Link>
							</div>
						)}
						{paragraph && <p>{paragraph}</p>}
					</div>
				</AnimatedWrapper>
			)}
			{displayedReviews && (
				<div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
					{displayedReviews.map((item, index) => (
						<React.Fragment key={index}>
							<CardReview
								// @ts-expect-error (TODO: Resolve missing props on reference docs)
								quote={item?.review || ''}
								avatar={{
									// @ts-expect-error (TODO: Resolve missing props on reference docs)
									src: item?.author?.picture?.asset?.url || '',
									// @ts-expect-error (TODO: Resolve missing props on reference docs)
									alt: item?.author?.name || 'Review avatar',
								}}
								// @ts-expect-error (TODO: Resolve missing props on reference docs)
								name={item?.author?.name || ''}
								// @ts-expect-error (TODO: Resolve missing props on reference docs)
								subtitle={item?.authorSubtitle || ''}
							/>
						</React.Fragment>
					))}
				</div>
			)}
		</Container>
	)
}

ReviewsBlock.displayName = 'ReviewsBlock'
