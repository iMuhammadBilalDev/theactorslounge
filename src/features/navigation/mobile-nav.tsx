'use client'

import React from 'react'
import { buildLink } from '@/util'
import { Link } from '@nextui-org/link'
import MobileNavList from './mobile-nav-list'
import { SlideInCanvas } from '@/ui/SlideInCanvas'
import type { Site as SiteType } from '@/lib/sanity.types'
import { Accordion, AccordionItem } from '@nextui-org/accordion'

interface MobileNavProps {
	siteDoc: SiteType
}

export const MobileNav: React.FC<MobileNavProps> = ({ siteDoc }) => {
	const headerMenu = siteDoc?.headerMenu || []
	return (
		<SlideInCanvas className="dark" right>
			<div className="apple !flex h-full flex-col">
				<div className="flex-1">
					<Link href="/" className="px-2 py-4 font-body text-base font-bold">
						Home
					</Link>
					<div className="px-2">
						<hr
							className="h-divider w-full shrink-0 border-none bg-divider"
							role="separator"
						/>
					</div>
					<Accordion
						selectionMode="single"
						itemClasses={{
							title: 'text-base font-bold font-body',
						}}
					>
						{headerMenu.map((item, index) => (
							<AccordionItem
								key={`navitem-${index}`}
								aria-label={item.link?.label}
								title={item.link?.label}
								classNames={{
									heading: 'mb-0',
									indicator: 'text-lg text-foreground',
								}}
							>
								{item.link?.label && !item.subMenu ? (
									<Link {...buildLink(item.link)}>{item.link?.label}</Link>
								) : (
									<>
										{item.subMenu && item.subMenu.length > 0 && (
											<div className="mb-4 flex flex-col gap-4 pl-4">
												{item.subMenu.map((subItem, subIndex) => (
													<Link
														{...buildLink(subItem.link)}
														className="text-sm"
														key={`sub_${subIndex}`}
													>
														{subItem.link?.label}
													</Link>
												))}
											</div>
										)}
									</>
								)}
							</AccordionItem>
						))}
					</Accordion>
				</div>
				<MobileNavList />
			</div>
		</SlideInCanvas>
	)
}

export default MobileNav
