'use client'

import { Button } from '@nextui-org/button'
import { Image } from '@nextui-org/image'
import { Link } from '@nextui-org/link'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { Tabs, Tab } from '@nextui-org/tabs'
import { buildImage } from '@/util/buildImage'
import { buildLink, buildText } from '@/util'
import type { TabbedFeature as TabbedFeatureType } from '@/lib/sanity.types'
import clsx from 'clsx'

interface Props extends TabbedFeatureType, BlockBaseProps {}

export type TabbedFeatureBlockProps =
	React.ComponentPropsWithoutRef<'section'> & Partial<Props>

export const TabbedFeatureBlock = (propsIn: TabbedFeatureBlockProps) => {
	const defaultContent =
		propsIn.useDefaultContent === true ? TabbedFeatureDefaults : {}
	const props = {
		...propsIn,
		...defaultContent,
	} as Props

	const isTutorsBlock = props.heading && props.heading.trim().toLowerCase().startsWith('meet the')

	return (
		<Container theme={props.theme} paddingTop="pt-16" paddingBottom="pb-16">
			<AnimatedWrapper direction="up" distance="short">
				<div className="block-header lg:mb-8">
					{props.subtitle && <span className="subtitle">{props.subtitle}</span>}
					{props.heading && <h2 className="lg:mb-8">{props.heading}</h2>}
					{props.description && <p>{props.description}</p>}
				</div>
			</AnimatedWrapper>
			<Tabs
				aria-label="Tabs"
				items={props.tabs}
				color="primary"
				defaultSelectedKey={0}
				classNames={{
					base: clsx('w-full justify-center', {
						hidden: props.tabs?.length === 1,
					}),
					tabList:
						'mb-6 xl:mb-12 light-alt:bg-sand-800 bg-white border-burgundy-500 border',
					tabContent: 'text-foreground hover:text-burgundy-500',
					tab: 'data-[hover-unselected=true]:opacity-100',
				}}
			>
				{props.tabs &&
					props.tabs.map((item, index) => (
						<Tab title={item.heading} key={`tab-${index}`}>
							<div className={clsx(
								'grid h-auto grid-cols-1 gap-x-20 gap-y-4 lg:min-h-[280px] lg:items-center xl:min-h-[380px]',
								!isTutorsBlock && 'lg:grid-cols-2',
								isTutorsBlock && 'lg:grid-cols-3',
							)}>
								<div className={clsx(
									'flex h-auto flex-col justify-center',
									isTutorsBlock && 'lg:col-span-2',
								)}>
									{item.heading && <h3>{item.heading}</h3>}
									{item.description && (
										<div className="md:text-md">
											{buildText(item.description)}
										</div>
									)}
									<div className="mt-6 flex gap-x-4 md:mt-8">
										{/* @ts-ignore (buildLink props) */}
										<Button
											// @ts-ignore (buildLink props)
											{...buildLink(item.button)}
											as={Link}
											color="primary"
											radius="sm"
											variant="bordered"
										>
											{item.button?.label || 'Read more'}
										</Button>
									</div>
								</div>
								<div className="flex h-auto flex-col justify-center">
									{item.image && (
										<Image
											src={buildImage(item.image)?.url()}
											// @ts-expect-error
											alt={item.image.alt}
											radius="sm"
											className="max-h-[380px] opacity-100"
										/>
									)}
								</div>
							</div>
						</Tab>
					))}
			</Tabs>
		</Container>
	)
}

export const TabbedFeatureDefaults: TabbedFeatureBlockProps = {}

TabbedFeatureBlock.displayName = 'TabbedFeatureBlock'
