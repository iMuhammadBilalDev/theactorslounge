import React, { ReactNode } from 'react'
import { BlockBaseProps } from '@/features/blocks/base.types'
import clsx from 'clsx'

interface OuterProps extends BlockBaseProps {
	elementType?: keyof JSX.IntrinsicElements
	className?: string
	children?: ReactNode
	backgroundImage?: string | null | undefined
	bgColourLight?: boolean
	// (TODO: Replace `verticalPadding` prop w/ these top/bottom props)
	paddingTop?: string
	paddingBottom?: string
	id?: string
}

interface InnerProps {
	className?: string
	children?: ReactNode
}

const InnerContainer: React.FC<InnerProps> = ({ className, children }) => (
	<div className={clsx('container mx-auto', className)}>{children}</div>
)

export const Container: React.FC<OuterProps> = ({
	elementType = 'section',
	theme,
	verticalPadding,
	paddingTop,
	paddingBottom,
	width,
	className,
	children,
	backgroundImage,
	bgColourLight,
	id = null,
}) => {
	const Element = elementType as keyof JSX.IntrinsicElements
	const computedTheme = backgroundImage ? 'dark' : theme
	const paddingOverride = paddingTop || paddingBottom

	return (
		<Element
			className={clsx(
				'relative bg-background px-[5%] text-foreground',
				computedTheme !== 'light' && computedTheme,
				bgColourLight &&
					(!computedTheme || computedTheme === 'light') &&
					'bg-grey-50',
				!paddingOverride &&
					(!verticalPadding || verticalPadding === 'default') &&
					'py-16',
				!paddingOverride && verticalPadding === 'tight' && 'py-8 md:py-12',
				!paddingOverride && verticalPadding === 'tightest' && 'py-2 md:py-3',
				paddingOverride && paddingTop,
				paddingOverride && paddingBottom,
				width === 'narrow' && 'lg:px-64 xl:px-72',
				className,
			)}
			style={{
				...(backgroundImage
					? {
							backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.60), rgba(0, 0, 0, 0.60)), url(${backgroundImage})`,
							backgroundSize: 'cover',
							backgroundPosition: 'center',
						}
					: {}),
			}}
			id={id || undefined}
		>
			<InnerContainer>{children}</InnerContainer>
		</Element>
	)
}
