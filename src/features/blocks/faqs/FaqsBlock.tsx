'use client'

import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { Accordion, AccordionItem } from '@nextui-org/accordion'
import type { Faqs as FaqsType, Faq as FaqType } from '@/lib/sanity.types'
import { buildText, buildLink } from '@/util'
import { PortableText } from '@portabletext/react'
import { stegaClean } from '@sanity/client/stega'
import { clsx } from 'clsx'

interface Props extends FaqsType, BlockBaseProps {}

export type FaqsBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const FaqsBlock = (props: FaqsBlockProps) => {
	const defaultContent = props.useDefaultContent === true ? FaqsDefaults : {}
	const {
		subtitle,
		heading,
		paragraph,
		questions,
		headingFooter,
		paragraphFooter,
		button,
	} = {
		...defaultContent,
		...props,
	} as Props

	const showFooter =
		!!stegaClean(headingFooter) ||
		!!stegaClean(paragraphFooter) ||
		!!stegaClean(button?.label)

	return (
		<Container theme={props.theme} width="narrow" className={props.className} verticalPadding={props.verticalPadding}>
			{(heading || paragraph) && (
				<AnimatedWrapper direction="up" distance="short">
					<div className={clsx('block-header', !paragraph && 'mb-12')}>
						{subtitle && <span className="subtitle">{subtitle}</span>}
						{heading && <h2>{heading}</h2>}
						{paragraph && <p>{paragraph}</p>}
					</div>
				</AnimatedWrapper>
			)}
			{questions && questions.length > 0 && (
				<Accordion>
					{questions.map((item, index) => (
						<AccordionItem
							// @ts-ignore (field type: reference - sub-fields not present in field def)
							aria-label={item.question}
							// @ts-ignore (field type: reference - sub-fields not present in field def)
							title={item.question}
							key={index}
							className="pb-4"
							classNames={{
								heading: 'mb-0',
								title: 'hover:text-burgundy-500',
								indicator: 'text-xl',
							}}
						>
							{/* @ts-ignore (field type: reference - sub-fields not present in field def) */}
							<PortableText value={item.answer} />
						</AccordionItem>
					))}
				</Accordion>
			)}
			{showFooter && (
				<div className="mt-20 text-center">
					{headingFooter && <h3>{headingFooter}</h3>}
					{paragraphFooter && <p>{paragraphFooter}</p>}
					{button && buildLink(button).href && (
						// @ts-expect-error
						<Button
							{...buildLink(button)}
							as={Link}
							color="primary"
							radius="sm"
							variant="solid"
						>
							{button.label || 'Read more'}
						</Button>
					)}
				</div>
			)}
		</Container>
	)
}

export const FaqsDefaults: FaqsBlockProps = {}

FaqsBlock.displayName = 'FaqsBlock'
