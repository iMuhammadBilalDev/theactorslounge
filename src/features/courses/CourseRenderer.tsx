import { CourseBody, CourseHeader, CourseMedia } from '@/features/courses'
import type { Page } from '@/lib/sanity.types'
import { Container } from '@/ui/container'
import { Link } from '@nextui-org/link'
import { Button } from '@nextui-org/button'
import React from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

export const CourseRenderer = ({ page }: { page: Page }) => {
	// @ts-ignore
	const levelNumber: number = parseInt(page.title?.match(/\d+/)[0])
	const previousLevel: number = levelNumber === 1 ? 3 : levelNumber - 1
	const nextLevel: number = levelNumber === 3 ? 1 : levelNumber + 1

	return (
		<Container verticalPadding="tight">
			{levelNumber && (
				<div className="mb-6 flex items-center gap-4 md:justify-end 2xl:mb-0">
					<Button
						href={`/programme/level-${previousLevel}`}
						className="flex-1 hover:bg-primary hover:text-white hover:!opacity-100 md:flex-none"
						as={Link}
						color="primary"
						radius="sm"
						variant="bordered"
						startContent={<FaChevronLeft />}
					>
						Level {previousLevel}
					</Button>
					<Button
						href={`/programme/level-${nextLevel}`}
						className="flex-1 hover:bg-primary hover:text-white hover:!opacity-100 md:flex-none"
						as={Link}
						color="primary"
						radius="sm"
						variant="bordered"
						endContent={<FaChevronRight />}
					>
						Level {nextLevel}
					</Button>
				</div>
			)}
			<header className="mb-12">
				{/* @ts-ignore-line */}
				<CourseHeader {...page.course} />
			</header>
			<div className="flex flex-col flex-wrap items-start gap-y-12 lg:flex-row xl:flex-nowrap xl:gap-x-12">
				<main className="flex w-full flex-col items-start xl:w-3/4">
					{/* @ts-ignore-line */}
					<CourseBody {...page.course} courseLocations={page.courseLocations} />
				</main>
				<aside className="lg:w-1/2 xl:w-1/4">
					{/* @ts-ignore-line */}
					<CourseMedia {...page.course} />
				</aside>
			</div>
		</Container>
	)
}
