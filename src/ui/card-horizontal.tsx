import { MdOutlineChevronRight } from 'react-icons/md'
import { Image } from '@nextui-org/image'
import type { ImageProps } from '@nextui-org/image'
import { Link } from '@nextui-org/link'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { User, UserProps } from '@nextui-org/user'
import { Chip } from '@nextui-org/chip'

interface Props {
	subtitle?: string
	title: string
	image: ImageProps
	description: string
	buttonText?: string
	linkURL?: string
	person?: UserProps
}

export type CardHorizontalProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const CardHorizontal = (props: CardHorizontalProps) => {
	const { title, image, description, buttonText, linkURL, person, subtitle } =
		props

	const cardContent = (
		<div className="light-alt:bg-sand-800 flex h-full w-full select-none flex-col items-start justify-between rounded-md border border-butterscotch-600 bg-white sm:flex-row">
			{image && (
				<div className="flex h-full max-h-[200px] w-full overflow-hidden sm:max-h-none sm:w-2/5">
					<AnimatedWrapper className="flex">
						<Image
							src={image.src}
							alt={image.alt}
							radius="none"
							className="sm:h-full sm:w-full sm:object-cover"
						/>
					</AnimatedWrapper>
				</div>
			)}
			<div className="flex h-full w-full flex-col justify-between p-4 sm:w-3/5 md:p-6">
				<div className="flex flex-col">
					{subtitle && (
						<Chip size="sm" className="mb-3 bg-grey-100">
							{subtitle}
						</Chip>
					)}
					<h3>{title}</h3>
					{description && (
						<p className="mb-0 text-sm text-foreground">{description}</p>
					)}
					{person && (
						<User
							name={person.name}
							description={person.description}
							avatarProps={person.avatarProps}
							className="mt-4 justify-start text-foreground"
						/>
					)}
				</div>
				{linkURL && (
					<div className="mt-4 flex items-center">
						<span className="text-sm text-primary">
							{buttonText || 'Read more'}
						</span>
						<MdOutlineChevronRight className="ml-1" />
					</div>
				)}
			</div>
		</div>
	)

	return linkURL ? (
		<Link
			href={linkURL}
			className="flex h-full w-full hover:no-underline"
			color="secondary"
		>
			{cardContent}
		</Link>
	) : (
		cardContent
	)
}
