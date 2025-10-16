import clsx from 'clsx'
import { fetchSanity, groq } from '@/lib/sanity/fetch'
import type { Site as SiteType } from '@/lib/sanity.types'
import {
	Navbar as NextUINavbar,
	NavbarBrand,
	NavbarContent,
} from '@nextui-org/navbar'
import Image from 'next/image'
import NextLink from 'next/link'
import NavLinks from './NavLinks'
import { Link } from '@nextui-org/link'
import { Button } from '@nextui-org/button'
import { NavBar } from '@/features/navigation'
import { PortableText } from '@portabletext/react'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { MobileNavToggleButton } from '@/features/navigation/mobile-nav-toggle'

interface Props extends BlockBaseProps {
	navbarOverlay?: boolean
}

export type SiteHeaderBlockProps = React.ComponentPropsWithoutRef<'header'> &
	Partial<Props>

const getSiteDocument = async () => {
	return await fetchSanity<SiteType>(
		groq`*[
				_type == 'site' &&
				main == true
			][0]`,
	)
}

export const SiteHeaderBlock = async (props: SiteHeaderBlockProps) => {
	const { navbarOverlay } = {
		...props,
	} as Props

	const siteDoc: SiteType = await getSiteDocument()

	return (
		<>
			<NextUINavbar
				maxWidth="full"
				position="sticky"
				className={clsx(
					'border-t-burgundy-500 px-[5%] py-4 text-foreground',
					navbarOverlay && '-mb-[90px] bg-transparent',
				)}
				classNames={{ base: '!p-0', content: 'banana', wrapper: 'px-0' }}
				height="auto"
				isBlurred={false}
				shouldHideOnScroll
				isBordered
			>
				<div className="flex w-full flex-col">
					{!!siteDoc.announcement?.length && (
						<div className="flex w-full justify-between gap-x-6 bg-burgundy-500 px-[5%] py-2 text-sm dark xl:relative">
							{/* <div className="w-full text-center lg:text-left xl:absolute xl:left-1/2 xl:top-1/2 xl:max-w-lg xl:-translate-x-1/2 xl:-translate-y-1/2 xl:text-center"> */}
							{/*<PortableText*/}
							{/*	value={siteDoc.announcement}*/}
							{/*	components={{*/}
							{/*		block: ({ children }) => <p className="mb-0">{children}</p>,*/}
							{/*	}}*/}
							{/*/>*/}
							{/* </div> */}
							<div className="hidden w-full lg:flex justify-end gap-x-4">
								<NavLinks />
							</div>
						</div>
					)}
					<div className="mx-auto flex w-full flex-row items-center px-[5%] py-4">
						<NavbarBrand className="pr-6 pl-6 lg:pl-0 justify-start">
							<NextLink href="/" className="-ml-[30px] sm:ml-0">
								<span className="text-inherit font-bold uppercase text-burgundy-500 dark:text-white">
									<Image
										src="/Logo_TAL.png"
										alt="The Actor's Lounge"
										width="80"
										height="81"
									/>
								</span>
							</NextLink>
						</NavbarBrand>
						<NavbarContent justify="center" className="mb-0 ml-0 pl-0">
							<NavBar siteDoc={siteDoc} />
						</NavbarContent>
						<NavbarContent
							className="mb-0 ml-0 gap-x-2 pl-0 flex"
							justify="end"
						>
							{/* TODO: Temporary fix for Google Tags, find a permanent fix later */}
							<Button
								className="bg-primary/10 hidden sm:flex"
								color="primary"
								radius="sm"
								size="md"
								href="/register-interest"
								variant="light"
								as="a"
							>
								Register Interest
							</Button>
							<Button
								color="primary"
								radius="sm"
								size="md"
								href="/signup"
								as={Link}
							>
								Apply Today
							</Button>
						</NavbarContent>
						<MobileNavToggleButton className="ml-6 sm:mr-6 lg:hidden" />
					</div>
				</div>
			</NextUINavbar>
		</>
	)
}
