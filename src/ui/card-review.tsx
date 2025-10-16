import { BiSolidStar } from 'react-icons/bi'
import { User } from '@nextui-org/user'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { buildText } from '@/util'

interface ImageProps {
	src: string
	alt?: string
}

interface Props {
	quote: string
	avatar: ImageProps
	name: string
	subtitle: string
	stars?: number
}

export type CardReviewProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const CardReview = (props: CardReviewProps) => {
	const stars = props.stars ?? 5

	return (
		<div className="flex w-full flex-col items-start justify-between rounded-md border border-butterscotch-600 bg-white p-6 md:p-8">
			<div className="mb-5 md:mb-6">
				<AnimatedWrapper direction="up" distance="short">
					<div className="mb-6 flex">
						{Array(stars)
							.fill(null)
							.map((_, starIndex) => (
								<BiSolidStar
									key={starIndex}
									className="mr-1 size-6 text-gold-600 dark:text-gold-500"
								/>
							))}
					</div>
				</AnimatedWrapper>
				{props.quote && (
					<blockquote className="md:text-md">
						{buildText(props.quote)}
					</blockquote>
				)}
			</div>
			{props.name && (
				<User
					name={props.name}
					description={props.subtitle}
					avatarProps={{
						src: props.avatar?.src,
						showFallback: false,
					}}
				/>
			)}
		</div>
	)
}
