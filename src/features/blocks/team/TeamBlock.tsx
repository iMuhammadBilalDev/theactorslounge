// @ts-nocheck (ref document props, i.e. Person)

'use client'

import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { Image } from '@nextui-org/image'
import { buildImage, buildLink, buildText } from '@/util'
import type { Person as PersonType, Team as TeamType } from '@/lib/sanity.types'
import { CardPerson } from '@/ui/card-person'
import type { PersonView } from '@/ui/card-person'
import { camelCaseToNormal } from '@/util/string'

interface Props extends TeamType, BlockBaseProps {}

export type TeamBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const TeamBlock = (props: TeamBlockProps) => {
	const defaultContent = props.useDefaultContent === true ? TeamDefaults : {}
	const {
		heading,
		subtitle,
		description,
		buttonPrimary,
		buttonSecondary,
		teamMembers,
		paddingTop,
		paddingBottom,
	} = {
		...defaultContent,
		...props,
	} as Props

	const profiles: PersonView[] = teamMembers
		? teamMembers?.map((member) => ({
				name: member.name,
				avatar: buildImage(member.picture)?.url(),
				role:
					member.specialisms && member.specialisms.length > 0
						? `${member.specialisms.join(', ')}`
						: camelCaseToNormal(member.role),
				bio: member.biography,
				social: {
					linkedIn: member.linkedIn,
					instagram: member.instagram,
					facebook: member.facebook,
					x: member.x,
				},
			}))
		: []

	return (
		<Container
			theme={props.theme}
			// paddingTop={paddingTop}
			// paddingBottom={paddingBottom}
		>
			<div className="text-center">
				<AnimatedWrapper direction="up" distance="short">
					{subtitle && <span className="subtitle">{subtitle}</span>}
					{heading && <h2>{heading}</h2>}
					{description && (
						<div className="md:text-md mt-4">{buildText(description)}</div>
					)}
					<div className="mt-6 flex justify-center gap-x-4 md:mt-8">
						{buttonPrimary && (
							// @ts-ignore (buildLink props)
							<Button
								{...buildLink(buttonPrimary)}
								as={Link}
								color="primary"
								radius="sm"
								variant="solid"
							>
								{buttonPrimary.label || 'Read more'}
							</Button>
						)}
						{buttonSecondary && (
							// @ts-ignore (buildLink props)
							<Button
								{...buildLink(buttonSecondary)}
								as={Link}
								color="primary"
								radius="sm"
								variant="bordered"
							>
								{buttonSecondary.label || 'Read more'}
							</Button>
						)}
					</div>
				</AnimatedWrapper>
			</div>
			<div className="mt-12 grid w-full grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
				{profiles &&
					profiles.map((person, index) => (
						<CardPerson key={index} {...(person as PersonView)} />
					))}
			</div>
		</Container>
	)
}

const TeamDefaults: TeamProps = {
	heading: 'Meet our team',
	subtitle: "We're hiring!",
	// description: [
	// 	{
	// 		type: 'paragraph',
	// 		children: [
	// 			{
	// 				text: 'Our philosophy is to build a great team and then empower them to do great things.',
	// 			},
	// 		],
	// 	},
	// ],
	// teamMembers: [
	// 	{
	// 		name: 'John Doe',
	// 		avatar: 'https://i.pravatar.cc/150?u=a04258114e29026708c',
	// 		role: 'CEO',
	// 		bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.',
	// 		social: {
	// 			twitter: '@john-doe',
	// 			linkedin: 'john-doe',
	// 			github: '@john-doe',
	// 		},
	// 	},
	// 	{
	// 		name: 'Jane Doe',
	// 		avatar: 'https://i.pravatar.cc/150?u=a04258ab4e29066708c',
	// 		role: 'CTO',
	// 		bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatibus.',
	// 		social: {
	// 			twitter: '@jane-doe',
	// 			linkedin: 'jane-doe',
	// 			github: '@jane-doe',
	// 		},
	// 	},
	// ],
}

TeamBlock.displayName = 'TeamBlock'
