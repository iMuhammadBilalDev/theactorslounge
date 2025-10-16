import React from 'react'
import { Container } from '@/ui/container'
import moment from 'moment'
import { BreadcrumbBar } from '@/features/navigation'
import { Link } from '@nextui-org/link'

export default async function Page() {
	const generateDates = (date: string) => {
		return Array.from({ length: 11 }, (_, i) =>
			moment(date).add(i, 'weeks').format('dddd Do MMMM'),
		)
	}

	return (
		<>
			<BreadcrumbBar currentPageTitle="Term Dates" />
			<Container theme="light-alt" verticalPadding="tight">
				<div className="mx-auto max-w-2xl">
					<div className="mb-12">
						<h2>Term Dates 2025 - 2026</h2>
						<div className="md:text-md mt-4">
							For specific dates on your course, find your{' '}
							<Link href="/locations">nearest location</Link>, then select the
							course you are interested in.
						</div>
					</div>
					<div className="space-y-16">
						<div>
							<h3>Autumn 2025</h3>
							<div className="overflow-x-auto border border-gray-200 shadow sm:rounded">
								<table className="w-full text-left text-sm">
									<thead className="border-b bg-burgundy-500 text-xs uppercase text-white">
										<tr>
											<th scope="col" className="px-4 py-4 2xl:px-6">
												SESSION
											</th>
											<th scope="col" className="px-4 py-4 2xl:px-6">
												DATE
											</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-gray-200">
										{generateDates('2025-09-22').map((date, index) => (
											<tr className="odd:bg-white even:bg-gray-100" key={index}>
												<td className="px-4 py-4 font-medium 2xl:px-6">
													{index === 5 && 'HALF TERM - No Session'}
													{index < 5 && `${index + 1}`}
													{index > 5 && `${index}`}
												</td>
												<td className="px-4 py-4 2xl:px-6">w/c {date}</td>
											</tr>
										))}
										<tr className="odd:bg-white even:bg-gray-100">
											<td className="px-4 py-4 font-medium 2xl:px-6">
												Showcase Weekend
											</td>
											<td className="px-4 py-4 2xl:px-6">
												Either Friday 5th, Saturday 6th or Sunday 7th December
											</td>
										</tr>
										<tr className="odd:bg-white even:bg-gray-100">
											<td className="px-4 py-4 font-medium 2xl:px-6">
												Term Ends
											</td>
											<td className="px-4 py-4 2xl:px-6"></td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>

						<div>
							<h3>Spring 2026</h3>
							<div className="overflow-x-auto border border-gray-200 shadow sm:rounded">
								<table className="w-full text-left text-sm">
									<thead className="border-b bg-burgundy-500 text-xs uppercase text-white">
										<tr>
											<th scope="col" className="px-4 py-4 2xl:px-6">
												WEEK COMMENCING
											</th>
											<th scope="col" className="px-4 py-4 2xl:px-6">
												DATE
											</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-gray-200">
										{generateDates('2026-01-19').map((date, index) => (
											<tr className="odd:bg-white even:bg-gray-100" key={index}>
												<td className="px-4 py-4 font-medium 2xl:px-6">
													{index === 4 && 'HALF TERM - No Session'}
													{index < 4 && `Week ${index + 1}`}
													{index > 4 && `Week ${index}`}
												</td>
												<td className="px-4 py-4 2xl:px-6">w/c {date}</td>
											</tr>
										))}
										<tr className="odd:bg-white even:bg-gray-100">
											<td className="px-4 py-4 font-medium 2xl:px-6">
												Showcase Weekend
											</td>
											<td className="px-4 py-4 2xl:px-6">
												Either Friday 10th, Saturday 11th or Sunday 12th April
											</td>
										</tr>
										<tr className="odd:bg-white even:bg-gray-100">
											<td className="px-4 py-4 font-medium 2xl:px-6">
												Term Ends
											</td>
											<td className="px-4 py-4 2xl:px-6"></td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>

						<div className="mt-16">
							<h3>Summer 2026</h3>
							<div className="overflow-x-auto border border-gray-200 shadow sm:rounded">
								<table className="w-full text-left text-sm">
									<thead className="border-b bg-burgundy-500 text-xs uppercase text-white">
										<tr>
											<th scope="col" className="px-4 py-4 2xl:px-6">
												WEEK COMMENCING
											</th>
											<th scope="col" className="px-4 py-4 2xl:px-6">
												DATE
											</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-gray-200">
										{generateDates('2026-05-04').map((date, index) => (
											<tr className="odd:bg-white even:bg-gray-100" key={index}>
												<td className="px-4 py-4 font-medium 2xl:px-6">
													{index === 3 && 'HALF TERM - No Session'}
													{index < 3 && `Week ${index + 1}`}
													{index > 3 && `Week ${index}`}
												</td>
												<td className="px-4 py-4 2xl:px-6">
													w/c {date}{' '}
													{index === 0 && '(Bank Holiday - Sessions run)'}
												</td>
											</tr>
										))}
										<tr className="odd:bg-white even:bg-gray-100">
											<td className="px-4 py-4 font-medium 2xl:px-6">
												Showcase Weekend
											</td>
											<td className="px-4 py-4 2xl:px-6">
												Either Friday 17th, Saturday 18th or Sunday 19th July
											</td>
										</tr>
										<tr className="odd:bg-white even:bg-gray-100">
											<td className="px-4 py-4 font-medium 2xl:px-6">
												Term Ends
											</td>
											<td className="px-4 py-4 2xl:px-6"></td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</Container>
		</>
	)
}

export function generateMetadata() {
	return {
		title: "Term Dates 2025 | The Actor's Lounge",
		description: 'Term dates for 2025',
	}
}
