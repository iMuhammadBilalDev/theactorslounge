import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import clsx from 'clsx'
import { buildImage, buildLink } from '@/util'
import type { CallToAction as CallToActionType } from '@/lib/sanity.types'

interface Props extends CallToActionType, BlockBaseProps {}

export type CallToActionBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const CallToActionBlock = (propsIn: CallToActionBlockProps) => {
	const defaultContent =
		propsIn.useDefaultContent === true ? CallToActionDefaults : {}
	const props = {
		...defaultContent,
		...propsIn,
	} as Props

	return (
		<Container
			theme={props.theme}
			backgroundImage={props.bgImage ? buildImage(props.bgImage)?.url() : null}
		>
			<div
				className={clsx(
					'flex flex-col',
					!props.bgImage && 'items-center text-center',
				)}
			>
				<div className="w-full xl:w-3/4">
					{props.heading && (
						<h2
							className={clsx(
								'text-3xl md:mb-4 md:text-4xl lg:text-5xl',
								props.bgImage && 'dark:text-white',
							)}
						>
							{props.heading}
						</h2>
					)}
					{props.description && (
						<p className="mb-0 mt-6" dangerouslySetInnerHTML={{__html: props.description}}></p>
					)}
				</div>
				<div className="mt-6 flex items-start justify-start gap-4">
					{props.buttonPrimary &&
						props.buttonPrimary.label &&
						(props.buttonPrimary.internal || props.buttonPrimary.external) && (
							<Button
								href={buildLink(props.buttonPrimary).href}
								as={Link}
								color="primary"
								radius="sm"
							>
								{props.buttonPrimary.label}
							</Button>
						)}
					{/* TODO: Using a tag as a temporary fix for Google Tags, find a permanent fix later */}
					{props.buttonSecondary &&
						props.buttonSecondary.label &&
						(props.buttonSecondary.internal ||
							props.buttonSecondary.external) && (
							<Button
								href={buildLink(props.buttonSecondary).href}
								as="a"
								color="primary"
								radius="sm"
								variant="light"
							>
								{props.buttonSecondary.label}
							</Button>
						)}
				</div>
			</div>
		</Container>
	)
}

export const CallToActionDefaults: CallToActionBlockProps = {
	heading: 'Medium length heading goes here',
	description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	buttonPrimary: { label: 'Primary button', _type: 'link', external: '#' },
	buttonSecondary: { label: 'Secondary button', _type: 'link', external: '#' },
	// bgImage: '/placeholder/placeholder-cta.jpg',
}

CallToActionBlock.displayName = 'CallToActionBlock'
