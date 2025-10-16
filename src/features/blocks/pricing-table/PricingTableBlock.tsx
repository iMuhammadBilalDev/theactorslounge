'use client'

import React from 'react'
import { Container } from '@/ui/container'
import { Card } from '@/ui/card'
import { Link } from '@nextui-org/link'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { AnimatedWrapper } from '@/ui/animated-wrapper'
import { Button } from '@nextui-org/button'
import { buildLink } from '@/util'
import type {
	PricingTable as PricingTableType,
	PricingTables as PricingTablesType,
} from '@/lib/sanity.types'

interface Props extends BlockBaseProps, PricingTablesType {}

export type PricingTableBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const PricingTableBlock = (props: PricingTableBlockProps) => {
	const { pricingTable } = props

	return (
		<Container theme={props.theme} paddingBottom="pb-16 md:pb-24 lg:pb-28" paddingTop="pt-16">
			<div className="mx-auto max-w-3xl">
				<AnimatedWrapper direction="up" distance="short">
					<div className="block-header">
						{props.subtitle && (
							<span className="subtitle">{props.subtitle}</span>
						)}
						{props.heading && <h2>{props.heading}</h2>}
						{props.description && <p>{props.description}</p>}
					</div>
				</AnimatedWrapper>
				{pricingTable && <PricingTableDetails {...pricingTable} />}
				{props.button && (
					<div className="mt-12 flex justify-center">
						{/* @ts-ignore (buildLink props) */}
						<Button
							{...buildLink(props.button)}
							as={Link}
							color="primary"
							radius="sm"
							variant="solid"
						>
							{props.button.label || 'Read more'}
						</Button>
					</div>
				)}
			</div>
		</Container>
	)
}

const PricingTableDetails = (props: PricingTableType) => {
	const {
		fullPrice,
		depositAmount,
		remainingBalance,
		balanceDueDate,
		instalmentPayments,
		instalmentAmount,
	} = props

	return (
		<div className="grid grid-cols-1 items-start gap-y-6 md:grid-cols-2 md:gap-x-4 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-12 xl:gap-x-12">
			<Card
				subtitle="Pay in Full"
				title={fullPrice}
				description={
					<div className="mt-8">
						<p className="subtitle">Or Pay Deposit</p>
						<table width="100%">
							<tr>
								<td>Deposit:</td>
								<td align="right">{depositAmount}</td>
							</tr>
							<tr>
								<td>Remaining Balance:</td>
								<td align="right">{remainingBalance}</td>
							</tr>
							<tr>
								<td>Remaining Balance Due:</td>
								<td align="right">{balanceDueDate}</td>
							</tr>
						</table>
					</div>
				}
				className="h-full"
			/>
			<Card
				subtitle="Pay Instalments"
				title={`${instalmentPayments}x ${instalmentAmount}`}
				description={
					<>
						<table width="100%">
							<tr>
								<td>1st instalment:</td>
								<td align="right">Due immediately</td>
							</tr>
							<tr>
								<td>2nd instalment:</td>
								<td align="right">Due 30 days later</td>
							</tr>
							<tr>
								<td>3rd instalment:</td>
								<td align="right">Due 60 days later</td>
							</tr>
						</table>
						{props.smallPrint && (
							<p className="mb-0 mt-6 text-xs">{props.smallPrint}</p>
						)}
					</>
				}
				className="h-full"
			/>
		</div>
	)
}

PricingTableBlock.displayName = 'PricingTableBlock'
