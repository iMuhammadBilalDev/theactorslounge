'use client'

import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { PortableText } from '@portabletext/react'
import type { PortableTextBlock } from 'next-sanity'
import { Image } from '@nextui-org/image'
import { buildImage } from '@/util'
import { clsx } from 'clsx'

interface Props extends BlockBaseProps {
	content: PortableTextBlock
}

export type SimpleTextBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const SimpleTextBlock = (props: SimpleTextBlockProps) => {
	const defaultContent =
		props.useDefaultContent === true ? SimpleTextDefaults : {}
	const { content } = { ...defaultContent, ...props } as Props

	return (
		<Container theme={props.theme}>
			<div className="mx-auto max-w-2xl">
				{content && (
					<div className="md:text-md portable">
						<PortableText
							value={content}
							components={{
								types: {
									image: ({ value, isInline }) => {
										return (
											<Image
												src={buildImage(value)?.url()}
												radius="sm"
												className={clsx(
													value._key !== 'eede6e496314' ? 'my-12' : 'my-6',
												)}
											/>
										)
									},
								},
							}}
						/>
					</div>
				)}
			</div>
		</Container>
	)
}

export const SimpleTextDefaults: SimpleTextBlockProps = {
	// content:
	// 	'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare.',
}

SimpleTextBlock.displayName = 'SimpleTextBlock'
