import { fetchSanity, groq } from '@/lib/sanity/fetch'
import type { Site as SiteType } from '@/lib/sanity.types'
import {
	BiLogoFacebookCircle,
	BiLogoInstagram,
	BiLogoLinkedinSquare,
	BiLogoYoutube,
} from 'react-icons/bi'
import { FaXTwitter } from 'react-icons/fa6'
import { Container } from '@/ui/container'
import Image from 'next/image'
import type { ImageProps } from '@nextui-org/image'
import { BlockBaseProps } from '@/features/blocks/base.types'

type Links = {
	title: string
	url: string
}

type SocialMediaLinks = {
	url: string
	icon: React.ReactNode
}

type ColumnLinks = {
	links: Links[]
}

type Address = {
	label: string
	value: string
}

type Contact = {
	label: string
	phone: string
	email: string
}

interface Props extends BlockBaseProps {
	logo: ImageProps
	address: Address
	contact: Contact
	columnLinks: ColumnLinks[]
	socialMediaLinks: SocialMediaLinks[]
	footerText?: string
	footerLinks: Links[]
}

export type FooterProps = React.ComponentPropsWithoutRef<'footer'> &
	Partial<Props>

export const SiteFooterBlock = (props: FooterProps) => {
	const defaultContent = props.useDefaultContent === true ? FooterDefaults : {}
	const {
		logo,
		address,
		contact,
		columnLinks,
		socialMediaLinks,
		footerText,
		footerLinks,
	} = {
		...defaultContent,
		...props,
	} as Props
	return (
		<Container elementType="footer" theme="dark" verticalPadding="tight">
			<footer>
				<div className="md:pb-18 grid grid-cols-1 gap-x-[4vw] gap-y-12 pb-12 md:gap-y-16 lg:grid-cols-[1fr_0.5fr] lg:gap-y-4 lg:pb-20">
					<div>
						<div className="mb-6 md:mb-8">
							<span className="text-inherit font-bold uppercase text-burgundy-500 dark:text-white">
								<Image
									src="/Logo_TAL_white.png"
									alt="The Actor's Lounge"
									width="80"
									height="81"
								/>
							</span>
						</div>
						{contact && (
							<div className="mb-6 md:mb-8">
								<div>
									{contact.label && (
										<p className="mb-1 text-sm font-semibold">
											{contact.label}
										</p>
									)}
									{(contact.phone || contact.email) && (
										<p className="flex flex-col text-sm md:mb-6">
											<a
												href={`tel:${contact.phone}`}
												className="focus-visible:outline-none"
											>
												07861 699 389
											</a>
											{contact.email && (
												<a
													href={`mailto:${contact.email}`}
													className="focus-visible:outline-none"
												>
													{contact.email}
												</a>
											)}
										</p>
									)}
								</div>
							</div>
						)}
						{socialMediaLinks && (
							<div className="grid grid-flow-col grid-cols-[max-content] items-start justify-start gap-x-3 gap-y-0">
								{socialMediaLinks.map((link, index) => (
									<a
										key={index}
										href={link.url}
										className="focus-visible:outline-none"
										target="_blank"
									>
										{link.icon}
									</a>
								))}
							</div>
						)}
					</div>
					{columnLinks && (
						<div className="grid grid-cols-1 items-start gap-x-6 gap-y-10 md:grid-cols-1 md:gap-x-8 md:gap-y-4">
							{columnLinks.map((column, index) => (
								<ul key={index} className="ml-0 list-none pl-0">
									{column.links.map((link, linkIndex) => (
										<li
											key={linkIndex}
											className="py-2 text-sm font-semibold lg:text-right"
										>
											<a href={link.url} className="focus-visible:outline-none">
												{link.title}
											</a>
										</li>
									))}
								</ul>
							))}
						</div>
					)}
				</div>
				<div className="flex flex-col-reverse items-start justify-between border-t-1 border-burgundy-400 pb-4 pt-6 text-sm md:flex-row md:items-start md:pb-0 md:pt-8">
					<div className="flex-1">
						{footerText && <p className="mt-8 md:mt-0 mb-2">{footerText}</p>}
						<div className="text-xs">
							<b>The Actor’s Lounge</b> is a trading name of <b>THE ACTORS LOUNGE LTD</b>, a company registered in England and Wales.
							<br/>
							Company number: <b>14519006</b>,
							VAT number: <b>471525885</b>
							<br/>
							Registered office: <b>316 Wimbledon Central 21-33 Worple Road, London, England, SW19 4BJ</b>
						</div>
					</div>
					{footerLinks && (
						<ul className="ml-0 grid list-none grid-flow-row grid-cols-[max-content] justify-end gap-x-0 gap-y-4 pl-0 text-sm md:grid-flow-col md:gap-x-6 md:gap-y-0 flex-1">
							{footerLinks.map((link, index) => (
								<li key={index} className="underline">
									<a
										href={link.url}
										className="no-underline focus-visible:outline-none"
									>
										{link.title}
									</a>
								</li>
							))}
						</ul>
					)}
				</div>
			</footer>
		</Container>
	)
}

export const FooterDefaults: FooterProps = {
	logo: {
		// url: '/',
		src: 'https://relume-assets.s3.amazonaws.com/logo-image.svg',
		alt: 'Logo image',
	},
	contact: {
		label: 'Contact Us:',
		phone: '+447861699389',
		email: 'act@theactorslounge.co.uk',
	},
	columnLinks: [
		{
			links: [
				{ title: 'Apply Today', url: '/signup' },
				{ title: 'Register Interest', url: '/register-interest' },
				{ title: 'Book A Discovery Call', url: '/meet' },
				{ title: 'FAQs', url: '/faqs' },
				{ title: 'Contact Us', url: '/contact' },
				{ title: 'Join the Team', url: '/join-the-team' },
			],
		},
		// {
		// 	links: [
		// 		{ title: 'Acting Classes', url: '/bristol' },
		// 		{ title: 'Cambridge Acting Classes', url: '/cambridge' },
		// 	],
		// },
	],
	socialMediaLinks: [
		{
			url: 'https://www.facebook.com/theactorslounge.co.uk',
			icon: <Image src="/images/socials/fb.png" alt="Facebook" width={40} height={40} />,
		},
		{
			url: 'https://www.instagram.com/theactorsloungeuk',
			icon: <Image src="/images/socials/insta.png" alt="Instagram" width={40} height={40} />,
		},
	],
	footerText: "© 2024 The Actor's Lounge. All rights reserved.",
	footerLinks: [
		{ title: 'Terms & Conditions', url: '/terms' },
		{ title: 'Privacy Policy', url: '/privacy' },
		{ title: 'Cookie Policy', url: '/cookies' },
		{ title: 'Safeguarding Policy', url: '/safeguarding-policy' },
	],
}

SiteFooterBlock.displayName = 'SiteFooterBlock'
