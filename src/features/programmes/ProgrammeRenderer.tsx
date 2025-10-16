'use client'

import { CourseSchedule, Programme, Venue } from '@/lib/sanity.types'
import { Container } from '@/ui/container'
import { Button } from '@nextui-org/button'
import { Link } from '@nextui-org/link'
import {
	FaArrowCircleDown,
	FaArrowCircleRight,
	FaCheck,
	FaChevronLeft,
	FaChevronRight,
	FaClock,
	FaMapMarkerAlt,
} from 'react-icons/fa'
import { CourseMedia } from '@/features/courses'
import React, { useEffect, useState } from 'react'
import { PortableText } from '@portabletext/react'
import { FaqsBlock } from '@/features/blocks'
import { buildLink } from '@/util'
import { useInView } from 'react-intersection-observer'
import { FaCircleCheck } from 'react-icons/fa6'
import { usePathname } from 'next/navigation'
import dates from './dates'
import otherLevels from './levels'
import { Tab, Tabs } from '@nextui-org/tabs'

export const ProgrammeRenderer: ({
	programme,
}: {
	programme: Programme
}) => JSX.Element = ({ programme }: { programme: Programme }) => {
	const { ref: faqsRef, inView: faqsInView } = useInView({
		threshold: 0.2,
	})

	let schedule: CourseSchedule = programme.courseSchedule
	let course: any = schedule.course
	let venue: Venue | undefined = schedule.venue
	let coursePoints = course.parts[0]
	let faqs: any = programme.faqs

	const getLevelNumber = (title: string) => {
		const match = title.match(/Level\s(\d+)/)
		return match ? match[1] : '1'
	}

	let applyURL = `/signup?step=1&classLocation=${schedule.classLocation?.replace(/[^A-Z\d\s]/gi, '').trim()}&classLevel=${getLevelNumber(course.title ?? '')}`

	let parts = usePathname().split('/')
	let location = parts[2]
	let level = parts[3]
	let titleLevel = level.replace(/^./, (c) => c.toUpperCase()).replace('-', ' ')

	// @ts-ignore
	let locationDates = dates[location]?.[level] || dates['default']

	let levelNumber: number = 1
	let levelType: string = 'A'

	const match = level.match(/^level-(\d+)([A-B]?)/i)
	if (match) {
		levelNumber = parseInt(match[1], 10)
		levelType = match[2] || 'A'
	}

	let otherLevel: string | undefined | null =
		otherLevels[location]?.[`level-${levelNumber}${levelType}`] ?? null

	const [showButtons, setShowButtons] = useState(false)
	useEffect(() => {
		const handleScroll = () => {
			setShowButtons(window.scrollY > 100)
		}

		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return (
		<Container paddingTop="pt-8" paddingBottom="pb-16">
			<header className="mb-4">
				<div className="flex flex-col-reverse items-start justify-between gap-4 md:flex-row">
					{programme.title && (
						<h1>{programme.title.replace(/(Level )(\d)[A-B]/i, `$1${levelNumber}`)}</h1>
					)}
				</div>
			</header>
			<div className="relative flex flex-col flex-wrap items-start gap-y-12 lg:flex-row xl:flex-nowrap xl:gap-x-12">
				<main className="flex w-full flex-col items-start xl:w-3/4">
					{otherLevel && (
						<div className="mb-8 flex flex-col items-center gap-x-8 gap-y-4 border-b-2 border-burgundy-500 md:flex-row md:items-start">
							<p className="font-semibold">
								Our Level {levelNumber} course consists of two terms and you may
								apply for either. The course you are offered will depend on your
								experience and spaces available.
							</p>
							<div className="text-center">
								<Tabs
									aria-label="Levels"
									color="primary"
									defaultSelectedKey={`level-${levelNumber}${levelType}`}
									classNames={{
										tabList:
											'light-alt:bg-sand-800 bg-white border-burgundy-500 border',
										tabContent: 'text-foreground hover:text-burgundy-500',
										tab: 'data-[hover-unselected=true]:opacity-100 px-4',
									}}
								>
									<Tab
										title={`Level ${levelNumber}A`}
										key={`level-${levelNumber}A`}
										href={`/locations/${location}/level-${levelNumber}`}
									/>
									<Tab
										title={`Level ${levelNumber}B`}
										key={`level-${levelNumber}B`}
										href={`/locations/${location}/level-${levelNumber}B`}
									/>
								</Tabs>
							</div>
						</div>
					)}
					{course.intro && (
						<ul className="mb-8 pl-5 text-xl">
							{course.intro
								.split(/-|\*\*\*/)
								.map(
									(item: any, index: number) =>
										item.trim() && <li key={index}>{item.trim()}</li>,
								)}
						</ul>
					)}
					<div className="border border-butterscotch-600 bg-white p-6 light-alt:bg-sand-800">
						<div className="mb-0 ml-0 grid grid-cols-1 gap-2 gap-x-6 pl-0 md:grid-cols-2">
							{coursePoints.keyPoints && coursePoints.keyPoints.length > 0 && (
								<div>
									{coursePoints.keyPointsHeading && (
										<h3>{coursePoints.keyPointsHeading}</h3>
									)}
									<ul className="mb-0 space-y-2">
										{coursePoints.keyPoints.map((item: any, index: number) => (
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
							<div>
								<h3>Course details:</h3>
								<div className="mb-0 ml-0 grid gap-4 pl-0">
									{venue?.name && (
										<div className="flex">
											<div className="min-w-10">
												<FaMapMarkerAlt size={24} className="text-grey-400" />
											</div>
											<p className="mb-0">
												<span className="subtitle mb-0 text-xs">Venue</span>
												<span className="text-sm font-semibold">
													{venue?.name}
												</span>
												<span className="block text-sm">
													{venue?.address?.street &&
														`${venue?.address.street}, `}
													{venue?.address?.city && `${venue?.address.city}, `}
													{venue?.address?.county &&
														`${venue?.address.county} `}
													{venue?.address?.postalCode &&
														venue?.address.postalCode}
												</span>
											</p>
										</div>
									)}
									{schedule.duration && (
										<div className="flex">
											<div className="min-w-10">
												<FaArrowCircleRight
													size={24}
													className="text-grey-400"
												/>
											</div>
											<p className="mb-0">
												<span className="subtitle mb-0 text-xs">Duration</span>
												<ul className="list disc mb-0 block list-inside text-sm">
													<li>{schedule.duration}</li>
													<li>One evening per week</li>
												</ul>
											</p>
										</div>
									)}
									<div className="flex">
										<div className="min-w-10">
											<FaArrowCircleDown size={24} className="text-grey-400" />
										</div>
										<p className="mb-0">
											<span className="subtitle mb-0 block text-xs">
												First Week of Term
											</span>
											<span className="block text-sm">
												{locationDates['first'][0]}
											</span>
										</p>
									</div>
									<div className="flex">
										<div className="min-w-10">
											<FaArrowCircleDown size={24} className="text-grey-400" />
										</div>
										<p className="mb-0">
											<span className="subtitle mb-0 block text-xs">
												Half Term - No Session
											</span>
											<span className="block text-sm">
												{locationDates['mid'][0]}
											</span>
										</p>
									</div>
									<div className="flex">
										<div className="min-w-10">
											<FaCircleCheck size={24} className="text-grey-400" />
										</div>
										<p className="mb-0">
											<span className="subtitle mb-0 block text-xs">
												End of Term Showcase
											</span>
											<span className="block text-sm">
												{locationDates['showcase'][0]}
											</span>
										</p>
									</div>
									<div className="flex">
										<div className="min-w-10">
											<FaClock size={24} className="text-grey-400" />
										</div>
										<p className="mb-0">
											<span className="subtitle mb-0 text-xs">Day/Time</span>
											<ul className="list disc mb-0 block list-inside text-sm">
												<li>
													{locationDates['time'] || 'Any evening, Mon-Thurs'}
												</li>
												<li>7.00 - 9.30pm</li>
											</ul>
										</p>
									</div>
								</div>
							</div>
						</div>
						{!!coursePoints.summary?.length && (
							<section className="portable mt-8 md:mb-6">
								<PortableText value={coursePoints.summary} />
							</section>
						)}
					</div>
					{(programme.previousLevelButton?.external ||
						programme.nextLevelButton?.external) && (
						<div className="mb-6 mt-8 flex w-full items-center justify-center gap-4 2xl:mb-0">
							{programme.previousLevelButton?.external && (
								<Button
									href={buildLink(programme.previousLevelButton).href}
									className="flex-1 hover:bg-primary hover:text-white hover:!opacity-100 md:flex-none"
									as={Link}
									color="primary"
									radius="sm"
									variant="bordered"
									startContent={<FaChevronLeft />}
								>
									{programme.previousLevelButton.label}
								</Button>
							)}
							{programme.nextLevelButton?.external && (
								<Button
									href={buildLink(programme.nextLevelButton).href}
									className="flex-1 hover:bg-primary hover:text-white hover:!opacity-100 md:flex-none"
									as={Link}
									color="primary"
									radius="sm"
									variant="bordered"
									endContent={<FaChevronRight />}
								>
									{programme.nextLevelButton.label}
								</Button>
							)}
						</div>
					)}
					{/* @ts-ignore */}
					{/*{programme.tutors?.tabs?.length && (*/}
					{/*	<div className="my-8">*/}
					{/*		<div className="py-8">*/}
					{/*			/!* @ts-ignore *!/*/}
					{/*			<TutorsBlock {...programme.tutors} />*/}
					{/*		</div>*/}
					{/*		<hr className="text-secondary" />*/}
					{/*	</div>*/}
					{/*)}*/}
					{faqs.length > 0 && (
						<div className="w-full" ref={faqsRef} id="faqs">
							<div className="my-8">
								<h3 className="text-3xl text-burgundy-500">
									{programme.faq_heading
										? programme.faq_heading
										: 'Got a question?'}
								</h3>
							</div>
							{faqs.map((faq: any, index: number) => (
								<FaqsBlock
									{...faq}
									key={faq._key}
									theme={index % 2 !== 0 ? 'light-alt' : 'light'}
									verticalPadding="tight"
									className="!px-0 md:!px-4"
								/>
							))}
						</div>
					)}
				</main>
				<aside className="sticky top-8 lg:w-1/2 xl:w-1/4">
					<div
						className={`overflow-hidden transition-all duration-500 ${
							showButtons ? "max-h-[200px] opacity-100 mb-8" : "max-h-0 opacity-0 mb-0"
						}`}
					>
						<div className="flex w-full flex-col items-center space-y-2">
							<Button
								className="w-full"
								color="primary"
								radius="sm"
								size="lg"
								href={applyURL}
								as={Link}
							>
								Apply Today
							</Button>
							<Button
								className="w-full bg-primary/10"
								color="primary"
								radius="sm"
								size="lg"
								href="/register-interest"
								variant="light"
								as="a"
							>
								Register Interest
							</Button>
							{!faqsInView && (
								<Link
									onPress={() =>
										document
											.getElementById('faqs')
											?.scrollIntoView({ behavior: 'smooth' })
									}
									color="foreground"
									className="cursor-pointer !outline-none"
								>
									Got a question?
								</Link>
							)}
							{faqsInView && (
								<Link href="/contact" color="foreground">
									Still got a question?
								</Link>
							)}
						</div>
					</div>
					{/* @ts-ignore-line */}
					<CourseMedia {...course} />
				</aside>
			</div>
		</Container>
	)
}
