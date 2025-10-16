import type { BlockBaseProps } from '@/features/blocks/base.types'
import type { Course as CourseType } from '@/lib/sanity.types'
import { Image } from '@nextui-org/image'
import { buildImage } from '@/util'

interface Props extends CourseType, BlockBaseProps {}

export type CourseMediaProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const CourseMedia = (propsIn: CourseMediaProps) => {
	const defaultContent =
		propsIn.useDefaultContent === true ? CourseMediaDefaults : {}
	const props = {
		...propsIn,
		...defaultContent,
	} as Props
	return (
		<div className="flex flex-col gap-y-6">
			{props.video && <video src={props.video} controls />}
			{props.images && props.images.length > 0 && (
				<>
					{props.images.map((item, index) => (
						<Image
							src={buildImage(item)?.url()}
							// alt={imageLeft.alt}
							radius="none"
							key={index}
						/>
					))}
				</>
			)}
		</div>
	)
}

export const CourseMediaDefaults: CourseMediaProps = {}

CourseMedia.displayName = 'CourseMedia'
