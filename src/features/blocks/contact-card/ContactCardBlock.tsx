import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { ContactCard as ContactCardType } from '@/lib/sanity.types'
import React from 'react'
import { PortableText } from '@portabletext/react'
import { buildLink } from '@/util'

interface Props extends ContactCardType, BlockBaseProps {}

export type ContactCardBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const ContactCardBlock = (props: ContactCardBlockProps) => {
	const { heading, description, headingFooter, button, secondaryButton } =
		props as Props

	return (
		<Container theme={props.theme}>
			<div>
				{heading && <h3>{heading}</h3>}
				{description && (
					<div className="portable">
						<PortableText value={description} />
					</div>
				)}
				{!description && (
					<div>
						Pop over to our <Link href="/faqs">FAQs</Link> page or contact us at{' '}
						<a href="mailto:act@theactorslounge.co.uk">
							act@theactorslounge.co.uk
						</a>
						.
					</div>
				)}
			</div>
			<div className="mt-12">
				{headingFooter && <h3>{headingFooter}</h3>}
				{!headingFooter && <h3>Ready to enrol?</h3>}
				<div className="flex items-center gap-2">
					{button && buildLink(button).href && (
						<Button
							href={buildLink(button).href}
							as={Link}
							color="primary"
							radius="sm"
							variant="solid"
						>
							{button.label || 'Apply Today'}
						</Button>
					)}
					{button && !buildLink(button).href && (
						<Button
							href="/signup"
							as={Link}
							color="primary"
							radius="sm"
							variant="solid"
						>
							Apply Today
						</Button>
					)}
					{secondaryButton && buildLink(secondaryButton).href && (
						<Button
							href={buildLink(secondaryButton).href}
							as={Link}
							color="primary"
							radius="sm"
							variant="light"
						>
							{secondaryButton.label || 'Not ready yet? Register your interest'}
						</Button>
					)}
					{secondaryButton && !buildLink(secondaryButton).href && (
						<Button
							href="/register-interest"
							as="a"
							color="primary"
							radius="sm"
							variant="light"
						>
							Not ready yet? Register your interest
						</Button>
					)}
				</div>
			</div>
		</Container>
	)
}

ContactCardBlock.displayName = 'ContactCardBlock'
