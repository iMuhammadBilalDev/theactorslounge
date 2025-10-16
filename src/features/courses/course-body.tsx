// @ts-nocheck (field type: reference - data fields not present in field def)
'use client'

import React from 'react'
import type { BlockBaseProps } from '@/features/blocks/base.types'
import type { Course as CourseType, CourseLocations } from '@/lib/sanity.types'
import { buildLink } from '@/util'
import { FaCheck } from 'react-icons/fa'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import { PortableText } from '@portabletext/react'
import { Tab, Tabs } from '@nextui-org/tabs'

interface Props extends CourseType, BlockBaseProps {
	courseLocations: CourseLocations
}

export type CourseBodyProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const CourseBody = (props: CourseBodyProps) => {
	if (props.parts.length === 1) {
		return (
			<>
				<CourseDetails
					{...props.parts[0]}
					faqs={props.faqs}
					partsCount={props.parts.length}
				/>
				{props.courseLocations && (
					<div className="mt-8">
						{props.courseLocations.heading && (
							<h3>{props.courseLocations.heading}</h3>
						)}
						<div className="flex flex-wrap gap-4">
							{props.courseLocations.items.map((item, index) => (
								<React.Fragment key={`1-${index}`}>
									<Button
										color="primary"
										radius="sm"
										size="md"
										href={buildLink(item.link).href}
										as={Link}
									>
										{item.title}
									</Button>
								</React.Fragment>
							))}
						</div>
					</div>
				)}
				{props.faqs && props.faqs.length > 0 && (
					<CourseFAQs faqs={props.faqs} />
				)}
			</>
		)
	}

	return (
		<>
			<Tabs
				aria-label="Course Parts"
				color="secondary"
				defaultSelectedKey={'tab-0'}
				classNames={{
					tabList:
						'mb-4 xl:mb-4 light-alt:bg-sand-800 bg-white border-butterscotch-600 border',
					tabContent: 'text-foreground hover:text-burgundy-500',
					tab: 'data-[hover-unselected=true]:opacity-100 px-4',
				}}
			>
				{props.parts.map((item, index) => (
					<Tab title={item.title} key={`tab-${index}`}>
						<CourseDetails
							{...item}
							faqs={props.faqs}
							partsCount={props.parts.length}
						/>
					</Tab>
				))}
			</Tabs>
			{props.faqs && props.faqs.length > 0 && <CourseFAQs faqs={props.faqs} />}
		</>
	)
}

const CourseDetails = (props: CourseBodyProps) => (
	<div className="border border-butterscotch-600 bg-white p-6 light-alt:bg-sand-800">
		{props.partsCount > 1 && <h2>{props.title}</h2>}
		{props.keyPoints && props.keyPoints.length > 0 && (
			<div className="mb-8">
				{props.keyPointsHeading && <h3>{props.keyPointsHeading}</h3>}
				<ul className="mb-0 ml-0 grid grid-cols-1 gap-2 gap-x-6 pl-0 md:grid-cols-2">
					{props.keyPoints.map((item, index) => (
						<li key={index} className="flex items-start gap-x-4">
							<span className="pt-1">
								<FaCheck className="text-primary" size={12} />
							</span>
							<span>{item}</span>
						</li>
					))}
				</ul>
			</div>
		)}
		{!!props.description?.length && (
			<section className="portable mb-6">
				<PortableText value={props.description} />
			</section>
		)}
	</div>
)

const CourseFAQs = ({ faqs }) => {
	if (!faqs || faqs.length === 0) return <></>

	return (
		<div className="mt-12">
			{/*<h3>Frequently Asked Questions</h3>*/}
			{/*<Accordion className="px-0">*/}
			{/*	{faqs.map((item, index) => (*/}
			{/*		<AccordionItem*/}
			{/*			aria-label={item.question}*/}
			{/*			title={item.question}*/}
			{/*			key={index}*/}
			{/*			classNames={{*/}
			{/*				heading: 'mb-0',*/}
			{/*				title: 'hover:text-burgundy-500 text-base',*/}
			{/*				indicator: 'text-xl',*/}
			{/*			}}*/}
			{/*		>*/}
			{/*			<PortableText value={item.answer} />*/}
			{/*		</AccordionItem>*/}
			{/*	))}*/}
			{/*</Accordion>*/}
			<div className="mb-12">
				<h3>Still have a question?</h3>
				<p>
					Pop over to our <Link href="/faqs">FAQs</Link> page or contact us at{' '}
					<a href="mailto:act@theactorslounge.co.uk">
						act@theactorslounge.co.uk
					</a>
					.
				</p>
			</div>
			<div className="mb-12 mt-12">
				<h3>Ready to enrol?</h3>
				<div className="flex items-center gap-2">
					<Button
						href="/signup"
						as={Link}
						color="primary"
						radius="sm"
						variant="solid"
					>
						Apply Today
					</Button>
					<Button
						href="/register-interest"
						as="a"
						color="primary"
						radius="sm"
						variant="light"
					>
						Not ready yet? Register your interest
					</Button>
				</div>
			</div>
		</div>
	)
}

export const CourseBodyDefaults: CourseBodyProps = {}

CourseBody.displayName = 'CourseBody'
