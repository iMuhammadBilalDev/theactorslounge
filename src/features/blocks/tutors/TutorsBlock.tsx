import { Image } from '@nextui-org/image'
import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { Tab, Tabs } from '@nextui-org/tabs'
import { buildImage } from '@/util/buildImage'
import { buildText } from '@/util'
import type { TabbedFeature as TabbedFeatureType } from '@/lib/sanity.types'

interface Props extends TabbedFeatureType, BlockBaseProps {}

export type TabbedFeatureBlockProps =
	React.ComponentPropsWithoutRef<'section'> & Partial<Props>

export const TutorsBlock = (propsIn: TabbedFeatureBlockProps) => {
	const defaultContent =
		propsIn.useDefaultContent === true ? TabbedFeatureDefaults : {}
	const props = {
		...propsIn,
		...defaultContent,
	} as Props

	const { tabs } = props

	return (
		<Container verticalPadding="tightest" className="!px-4 lg:!px-2">
			<AnimatedWrapper direction="up" distance="short">
				<div className="block-header mb-0">
					{props.subtitle && <span className="subtitle">{props.subtitle}</span>}
					{props.heading && <h2>{props.heading}</h2>}
					{props.description && <p>{props.description}</p>}
				</div>
			</AnimatedWrapper>

			{/* @ts-ignore */}
			{tabs?.length > 1 ? (
				<Tabs
					aria-label="Tabs"
					items={tabs}
					size="lg"
					color="primary"
					defaultSelectedKey={0}
					classNames={{
						base: 'w-full justify-center',
						tabList:
							'mb-6 xl:mb-12 light-alt:bg-sand-800 bg-white border-burgundy-500 border',
						tabContent: 'text-foreground hover:text-burgundy-500',
						tab: 'data-[hover-unselected=true]:opacity-100',
					}}
				>
					{/* @ts-ignore */}
					{tabs.map((item, index) => (
						<Tab title={item.heading} key={`tab-${index}`}>
							<TabContent item={item} />
						</Tab>
					))}
				</Tabs>
			) : tabs?.length === 1 ? (
				<div className="mt-16">
					<TabContent item={tabs[0]} />
				</div>
			) : null}
		</Container>
	)
}

{/* @ts-ignore */}
const TabContent = ({ item }: { item: Props['tabs'][0] }) => (
	<div className="relative grid h-auto grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-2 lg:items-start 2xl:grid-cols-3 2xl:gap-x-20">
		<div className="flex h-auto flex-col justify-center 2xl:col-span-2">
			{item.heading && <h3 className="text-primary">{item.heading}</h3>}
			{item.description && (
				<div className="md:text-md">{buildText(item.description)}</div>
			)}
		</div>
		<div className="row-start-1 flex h-auto flex-col items-center justify-center lg:sticky lg:top-8 lg:row-start-auto 2xl:relative 2xl:top-0">
			{item.image && (
				<Image
					src={buildImage(item.image)?.url()}
					alt={item.image.alt}
					radius="sm"
					className="opacity-100"
				/>
			)}
		</div>
	</div>
)

export const TabbedFeatureDefaults: TabbedFeatureBlockProps = {}

TutorsBlock.displayName = 'TabbedFeatureBlock'
