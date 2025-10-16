import { Button } from '@nextui-org/button'
import { Image } from '@nextui-org/image'
import { Container } from '@/ui/container'
import type { BlockBaseProps } from '@/features/blocks/base.types'
import type { PageHeader as PageHeaderType } from '@/lib/sanity.types'
import { buildImage } from '@/util/buildImage'
import clsx from 'clsx'

interface Props extends PageHeaderType, BlockBaseProps {}

export type PageHeaderBlockProps = React.ComponentPropsWithoutRef<'header'> &
	Partial<Props>

export const PageHeaderBlock = (propsIn: PageHeaderBlockProps) => {
	const defaultContent =
		propsIn.useDefaultContent === true ? PageHeaderDefaults : {}
	const props = {
		...propsIn,
		...defaultContent,
	} as Props
	return (
		<Container
			elementType="header"
			verticalPadding={props.bgImage ? 'default' : 'tight'}
			backgroundImage={props.bgImage ? buildImage(props.bgImage)?.url() : null}
			bgColourLight
		>
			<div className="text-center">
				{props.heading && (
					<h1
						className={clsx(
							'mx-auto max-w-4xl text-burgundy-500 dark:text-white',
							!props.paragraph && 'mb-0',
						)}
					>
						{props.heading}
					</h1>
				)}
				{props.paragraph && (
					<p className="md:text-md mb-0 mt-8">{props.paragraph}</p>
				)}
			</div>
		</Container>
	)
}

export const PageHeaderDefaults: PageHeaderBlockProps = {
	heading: 'Lorem ipsum dolor sit amet',
	paragraph:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.',
}

PageHeaderBlock.displayName = 'PageHeaderBlock'
