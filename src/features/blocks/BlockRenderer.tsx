import { BentoGridBlock } from '@/features/blocks/bento-grid'
import { CallToActionBlock } from '@/features/blocks/call-to-action'
import { CardGridBlock } from '@/features/blocks/card-grid'
import { CourseSchedulesBlock } from '@/features/blocks/course-schedules'
import { FaqsBlock } from '@/features/blocks/faqs'
import {
	FeatureBlock,
	FeatureLargeBlock,
	FeatureNewBlock,
	TabbedFeatureBlock,
} from '@/features/blocks/feature'
import { FormInterestBlock, FormInterestThankYouBlock } from '@/features/blocks/form-interest'
import { GalleryBlock } from '@/features/blocks/gallery'
import { HeroBlock } from '@/features/blocks/hero'
import { LogosBlock } from '@/features/blocks/logos'
import { PageHeaderBlock } from '@/features/blocks/page-header'
import { PostGridBlock } from '@/features/blocks/post-grid'
import { PricingTableBlock } from '@/features/blocks/pricing-table'
import { ReviewsBlock } from '@/features/blocks/reviews'
import { SchoolGridBlock } from '@/features/blocks/school-grid'
import { SimpleTextBlock } from '@/features/blocks/simple-text'
import { TeamBlock } from '@/features/blocks/team'
import { ContactCardBlock } from '@/features/blocks/contact-card'
import { SchoolLocationsBlock } from '@/features/blocks/school-locations'
import { MeetUsBlock } from '@/features/blocks/meet-us'
import { FormTutorRegisterBlock } from './form-tutor-register'
import { DownloadFileBlock } from '@/features/download-file'

export const BlockRenderer = ({
	blocks,
}: {
	// @ts-ignore (TODO: Resolve needed `Block` type)
	blocks?: Sanity.Block[]
}) => {
	return (
		<>
			{blocks?.map((block, index) => {
				let oddNumberedBlock = !!(index % 2)
				const theme = block.themeDark
					? 'dark'
					: oddNumberedBlock
						? 'light'
						: 'light-alt'
				switch (block._type) {
					case 'bentoGrid':
						return <BentoGridBlock {...block} key={block._key} theme={theme} />
					case 'callToAction':
						return (
							<CallToActionBlock {...block} key={block._key} theme={theme} />
						)
					case 'contactCard':
						return (
							<ContactCardBlock {...block} key={block._key} theme={theme} />
						)
					case 'courseSchedules':
						return (
							<CourseSchedulesBlock {...block} key={block._key} theme={theme} />
						)
					case 'faqs':
						return <FaqsBlock {...block} key={block._key} theme={theme} />
					case 'feature':
						return <FeatureBlock {...block} key={block._key} theme={theme} />
					case 'featureNew':
						return <FeatureNewBlock {...block} key={block._key} theme={theme} />
					case 'featureLarge':
						return (
							<FeatureLargeBlock {...block} key={block._key} theme={theme} />
						)
					case 'formInterest':
						return (
							<FormInterestBlock {...block} key={block._key} theme={theme} />
						)
					case 'formTutorRegister':
						return (
							<FormTutorRegisterBlock {...block} key={block._key} theme={theme} />
						)
					case 'formInterestThankYou':
						return (
							<FormInterestThankYouBlock {...block} key={block._key} theme={theme} />
						)
					case 'gallery':
						return <GalleryBlock {...block} key={block._key} theme={theme} />
					case 'grid':
						return <CardGridBlock {...block} key={block._key} theme={theme} />
					case 'heroHeader':
						return <HeroBlock {...block} key={block._key} theme={theme} />
					case 'schoolsGrid':
						return <SchoolGridBlock {...block} key={block._key} theme={theme} />
					case 'schoolLocations':
						return <SchoolLocationsBlock {...block} key={block._key} theme={theme} />
					case 'simpleText':
						return <SimpleTextBlock {...block} key={block._key} theme={theme} />
					case 'tabbedFeature':
						return (
							<TabbedFeatureBlock {...block} key={block._key} theme={theme} />
						)
					case 'team':
						return <TeamBlock {...block} key={block._key} theme={theme} />
					case 'logos':
						return <LogosBlock {...block} key={block._key} theme={theme} />
					case 'pageHeader':
						return <PageHeaderBlock {...block} key={block._key} theme={theme} />
					case 'postGrid':
						return <PostGridBlock {...block} key={block._key} theme={theme} />
					case 'pricingTables':
						return (
							<PricingTableBlock {...block} key={block._key} theme={theme} />
						)
					case 'reviews': {
						return <ReviewsBlock {...block} key={block._key} theme={theme} />
					}
					case 'meet':
						return <MeetUsBlock {...block} key={block._key} theme={theme} />
					case 'downloadFile':
						return <DownloadFileBlock {...block} key={block._key} theme={theme} />
					default:
						return <div data-type={block._type} key={block._key} />
				}
			})}
		</>
	)
}
