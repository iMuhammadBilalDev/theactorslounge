'use client'

import { Breadcrumbs, BreadcrumbItem } from '@nextui-org/breadcrumbs'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { FaHome } from 'react-icons/fa'
import type { Link } from '@/lib/sanity.types'
import { buildLink } from '@/util'
import { clsx } from 'clsx'

interface Props extends BlockBaseProps {
	crumbs: Link[]
	currentPageTitle: string
}

export type BreadcrumbBarProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const BreadcrumbBar = (props: BreadcrumbBarProps) => {
	return (
		<Container
			theme={props.theme}
			verticalPadding="tightest"
			className="hidden sm:block"
		>
			<Breadcrumbs underline="hover">
				<BreadcrumbItem
					classNames={{
						item: 'text-grey-700 hover:text-primary data-[current=true]:text-foreground data-[current=true]:hover:text-foreground',
					}}
					startContent={<FaHome className="mr-0.5" />}
					href="/"
				>
					Home
				</BreadcrumbItem>
				{props.crumbs &&
					props.crumbs.map((item, index) => (
						<BreadcrumbItem
							classNames={{
								item: clsx(
									'text-grey-700 data-[current=true]:text-foreground data-[current=true]:hover:text-foreground hover:no-underline cursor-default',
									buildLink(item).href &&
										'hover:text-primary hover:underline cursor-pointer',
								),
							}}
							href={buildLink(item).href}
							key={`breadcrumb-${index}`}
						>
							{item.label}
						</BreadcrumbItem>
					))}
				{props.currentPageTitle && (
					<BreadcrumbItem
						classNames={{
							item: 'text-grey-700 hover:text-primary data-[current=true]:text-foreground data-[current=true]:hover:text-foreground',
						}}
					>
						{props.currentPageTitle.split('|')[0].trim()}
					</BreadcrumbItem>
				)}
			</Breadcrumbs>
		</Container>
	)
}

export const BreadcrumbsDefaults: BreadcrumbBarProps = {}

BreadcrumbBar.displayName = 'BreadcrumbBar'
