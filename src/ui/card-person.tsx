'use client'

import React from 'react'
import { Avatar } from '@nextui-org/avatar'
import { Link } from '@nextui-org/link'
import { FaLinkedin } from 'react-icons/fa'
import { FaInstagram } from 'react-icons/fa'
import { FaFacebook } from 'react-icons/fa'
import { BsTwitterX } from 'react-icons/bs'

import { clsx } from 'clsx'

export type PersonView = {
	name: string
	avatar?: string
	role?: string
	bio?: string
	social?: {
		linkedIn?: string
		instagram?: string
		facebook?: string
		x?: string
	}
}

export type CardPersonProps = React.HTMLAttributes<HTMLDivElement> & PersonView

export const CardPerson = React.forwardRef<HTMLDivElement, CardPersonProps>(
	({ children, avatar, name, role, bio, social, className, ...props }, ref) => (
		<div
			ref={ref}
			className={clsx(
				'flex flex-col items-center rounded-md border border-butterscotch-600 bg-white p-6 px-4 py-6 text-center',
				className,
			)}
			{...props}
		>
			<Avatar className="h-24 w-24 text-grey-500" src={avatar} />
			{name && <h3 className="mb-0 mt-4 text-lg">{name}</h3>}
			{role && <span className="text-sm text-default-600">{role}</span>}
			{bio && <p className="mb-0 mt-2 text-sm">{bio}</p>}
			{(social?.linkedIn ||
				social?.instagram ||
				social?.facebook ||
				social?.x) && (
				<>
					<div className="mt-4 flex gap-4">
						{social?.linkedIn && (
							<Link isExternal href={social?.linkedIn}>
								<FaLinkedin className="text-default-400" width={20} />
							</Link>
						)}
						{social?.instagram && (
							<Link isExternal href={social?.instagram}>
								<FaInstagram className="text-default-400" width={20} />
							</Link>
						)}
						{social?.facebook && (
							<Link isExternal href={social?.facebook}>
								<FaFacebook className="text-default-400" width={20} />
							</Link>
						)}
						{social?.x && (
							<Link isExternal href={social?.x}>
								<BsTwitterX className="text-default-400" width={20} />
							</Link>
						)}
					</div>
				</>
			)}
		</div>
	),
)

CardPerson.displayName = 'CardPerson'

export default CardPerson
