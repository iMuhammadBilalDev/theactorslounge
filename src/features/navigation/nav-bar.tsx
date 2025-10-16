'use client'

import React from 'react'
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuIndicator,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from '@/ui/navmenu'
import clsx from 'clsx'
import type { Site as SiteType } from '@/lib/sanity.types'
import { buildLink } from '@/util'

interface Props {
	siteDoc: SiteType
}

export type BreadcrumbBarProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const NavBar = (props: BreadcrumbBarProps) => {
	const headerMenu = props.siteDoc?.headerMenu

	return (
		<NavigationMenu className="hidden !w-auto lg:flex">
			<NavigationMenuList className="center m-0 flex list-none rounded-[6px] bg-white p-1">
				{headerMenu?.map((item, index) => (
					<React.Fragment key={`navitem-${index}`}>
						{item.link && item.link.label && (
							<>
								{!item.subMenu ? (
									<NavigationMenuItem>
										{/* @ts-ignore (buildLink props) */}
										<NavigationMenuLink
											{...buildLink(item.link)}
											className={navigationMenuTriggerStyle}
										>
											{item.link?.label}
										</NavigationMenuLink>
									</NavigationMenuItem>
								) : (
									<>
										{item.subMenu && (
											<NavigationMenuItem>
												<NavigationMenuTrigger>
													{item.link.external ? (
														<>
															{/* @ts-ignore */}
															<NavigationMenuLink
																{...buildLink(item.link)}
																className={clsx(
																	navigationMenuTriggerStyle,
																	'!px-0',
																)}
															>
																{item.link?.label}
															</NavigationMenuLink>
														</>
													) : (
														<>{item.link?.label}</>
													)}
												</NavigationMenuTrigger>
												<NavigationMenuContent className="max-w-[850px]">
													<ul
														className={clsx(
															'm-0 grid list-none gap-x-[10px] p-[22px] sm:grid-cols-[1fr_1fr]',
															item.subMenu[0].caption && 'w-[700px]',
															!item.subMenu[0].caption && 'w-[400px]',
														)}
													>
														{item.subMenu &&
															item.subMenu.map((subItem, index) => (
																<React.Fragment key={`navsubitem-${index}`}>
																	{subItem.link && (
																		// @ts-ignore (buildLink props)
																		<ListItem
																			title={subItem.link.label}
																			{...buildLink(subItem.link)}
																		>
																			{subItem.caption && (
																				<>{subItem.caption}</>
																			)}
																		</ListItem>
																	)}
																</React.Fragment>
															))}
													</ul>
												</NavigationMenuContent>
											</NavigationMenuItem>
										)}
									</>
								)}
							</>
						)}
					</React.Fragment>
				))}
				<NavigationMenuIndicator />
			</NavigationMenuList>
			{/* <div className="perspective-[2000px] absolute left-0 top-full flex w-full justify-center">
				<NavigationMenuViewport className="relative mt-[10px] h-[var(--radix-navigation-menu-viewport-height)] w-full origin-[top_center] overflow-hidden rounded-[6px] bg-white transition-[width,_height] duration-300 data-[state=closed]:animate-scaleOut data-[state=open]:animate-scaleIn sm:w-[var(--radix-navigation-menu-viewport-width)]" />
			</div> */}
		</NavigationMenu>
	)
}

const ListItem = React.forwardRef<
	React.ElementRef<'a'>,
	React.ComponentPropsWithoutRef<'a'>
>(({ className, title, children, ...props }, ref) => {
	return (
		<li className="row-span-3 grid">
			<NavigationMenuLink asChild>
				<a
					ref={ref}
					className={clsx(
						'block min-w-40 select-none space-y-1 rounded-md p-3 leading-none text-foreground no-underline outline-none transition-colors hover:bg-grey-50 hover:text-primary hover:no-underline',
						className,
					)}
					{...props}
				>
					<span className="text-sm font-medium leading-none">{title}</span>
					<p className="line-clamp-2 text-sm leading-snug text-grey-700">
						{children}
					</p>
				</a>
			</NavigationMenuLink>
		</li>
	)
})
ListItem.displayName = 'ListItem'
