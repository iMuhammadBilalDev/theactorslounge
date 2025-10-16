'use client'

import React, { useState, useEffect, useTransition } from 'react'
import { Button } from '@nextui-org/button'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { useStateMachine } from 'little-state-machine'
import { updateAction } from '../checkout.session'
import type { CheckoutState } from '../checkout.types'
import { Link } from '@nextui-org/link'
import { fetchAvailability } from '@/features/availability'
import { TermStatus } from '@/features/availability'
import { CircularProgress } from '@nextui-org/progress'
import type { AvailabilityResultViewModel } from '@/features/availability'
import type { TermDetails } from '@/features/availability'
import { framerTransitions } from '@/util'
import { domAnimation, LazyMotion, m } from 'framer-motion'
import { formatPrice } from '@/util/price'
import { saveToDbAndPipedrive as updateCheckout } from '@/features/checkout/step-2/actions'
import {
	calculateInstalmentDate,
} from '@/features/checkout/checkout.actions'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'

interface CheckoutRenewTermAvailabilityProps
	extends React.HTMLAttributes<HTMLFormElement> {
	onBack: () => void
	onNext: () => void
}

const CheckoutRenewTermAvailability = React.forwardRef<
	HTMLFormElement,
	CheckoutRenewTermAvailabilityProps
>(({ className, onBack, onNext, ...props }, ref) => {
	const { actions, state } = useStateMachine({ updateAction })
	const [isPending, startTransition] = useTransition()
	const [termDetails, setTermDetails] = useState<TermDetails>()
	const [error, setError] = useState<boolean>(false)
	const studentRenewalFound = !!state.Checkout.renewProductId

	const startAvailabilityCheck = async () => {
		startTransition(async () => {
			try {
				const data: AvailabilityResultViewModel | null =
					await fetchAvailability({ productId: state.Checkout.renewProductId })
				const classLocation =
					data?.termNonBeginner?.classLocation ??
					data?.termBeginner?.classLocation
				if (!classLocation)
					throw new Error('Could not establish class location')
				actions.updateAction({
					...state.Checkout,
					classLocation,
				})
				if (data) {
					await saveAvailabilityResult(data)
				} else {
					setError(true)
				}
			} catch (error) {
				Logger.error(
					'Error retrieving data at checkout availability check',
					error,
				)
			}
		})
	}

	const saveAvailabilityResult = async (data: AvailabilityResultViewModel) => {
		let termData
		if (data) {
			if (data.termBeginner && state.Checkout.experienceLevel === 'beginner') {
				termData = data.termBeginner
			}
			if (state.Checkout.experienceLevel === 'pro') {
				if (data.termNonBeginner) {
					termData = data.termNonBeginner
				} else {
					termData = data.termBeginner // No non-beginner products available
				}
			}
			if (state.Checkout.renewProductId) {
				termData = data.termNonBeginner ?? data.termBeginner
			}
			if (termData) {
				setTermDetails(termData)

				// (TODO: Move to availability.model.ts)
				// @ts-expect-error
				const stateUpdate: CheckoutState = {
					termStatus: termData.status,
					termTitle: `${termData.season} Term ${termData.year} (${termData.classLocation})`,
					termStartDate: `Week commencing ${termData.startDate}`,
					termPriceFull: termData.priceFull,
					termPriceFullFormatted: formatPrice(termData.priceFull),
					termPriceDeposit: termData.priceDeposit,
					termPriceDepositFormatted: formatPrice(termData.priceDeposit),
					termPriceRemaining: termData.priceRemaining,
					termPriceRemainingFormatted: formatPrice(termData.priceRemaining),
					termPriceInstalment: termData.priceInstalment,
					termPriceInstalmentFormatted: formatPrice(termData.priceInstalment),
					termFullPaymentNow: termData.fullPaymentNow,
					termBalanceDueDate: termData.balanceDueDate?.toString() ?? '',
					termNextPayment: '',
					termDepositOption: !termData.fullPaymentNow,
					instalmentTwoDate: await calculateInstalmentDate(2),
					instalmentThreeDate: await calculateInstalmentDate(3),
				}
				actions.updateAction(stateUpdate)
				// (TODO: Add try/catch)
				await updateCheckout(stateUpdate, state.Checkout)
			} else {
				setError(true)
			}
		} else {
			setError(true)
		}
	}

	useEffect(() => {
		if (studentRenewalFound) {
			startAvailabilityCheck()
		}
	}, [])

	return (
		<div className="flex flex-col gap-y-8">
			{!studentRenewalFound && (
				<div>
					<h1 className="mb-3 text-3xl text-danger">
						Could not find your record
					</h1>
					<p>
						Sorry, but we couldn't find your student record based on the details
						provided. Please check the details in the previous step and try
						again.
					</p>
					<p>
						If the problem persists, please contact us at{' '}
						<a href="mailto:act@theactorslounge.co.uk">
							act@theactorslounge.co.uk
						</a>
						.
					</p>
					<Button color="primary" radius="sm" variant="solid" onClick={onBack}>
						<FaChevronLeft size={12} />
						Back
					</Button>
				</div>
			)}
			{studentRenewalFound && (
				<>
					<div className="w-full text-medium text-default-500">
						{isPending && (
							<div className="flex items-center justify-center gap-x-6">
								<CircularProgress
									size="lg"
									classNames={{
										indicator: 'stroke-primary',
									}}
									aria-label="Loading..."
								/>
								<h1 className="mb-0 text-3xl">
									Checking class availability...
								</h1>
							</div>
						)}
					</div>
					{!isPending && (
						<LazyMotion features={domAnimation}>
							<m.div
								key={'page'}
								animate="center"
								className="w-full"
								custom={1}
								exit="exit"
								initial="exit"
								transition={{
									y: {
										ease: 'backOut',
										duration: 0.35,
									},
									opacity: { duration: 0.4 },
								}}
								variants={framerTransitions}
							>
								<div className="flex flex-col gap-y-8">
									{!error && (
										<>
											{termDetails?.status === TermStatus.Full && (
												<div>
													<h1 className="mb-3 text-3xl text-danger">
														Fully booked!
													</h1>
													<p className="mb-0">
														We are very sorry, but the next term at your chosen
														location is fully booked.
													</p>
												</div>
											)}
											{termDetails?.status === TermStatus.Closed && (
												<div>
													<h1 className="mb-3 text-3xl text-danger">
														Course not open for bookings
													</h1>
													<p className="mb-0">
														We are very sorry, but the next term at your chosen
														location is not accepting bookings at this time.
													</p>
												</div>
											)}
											{(termDetails?.status === TermStatus.OK ||
												termDetails?.status === TermStatus.Limited) && (
												<div>
													<h1 className="mb-3 text-3xl text-success-600">
														Good news!
													</h1>
													<p className="mb-0">
														We have a place available for you next term.
													</p>
												</div>
											)}
											<div className="flex flex-col gap-y-6 border border-butterscotch-600 p-6">
												{termDetails?.season &&
													termDetails?.classLocation &&
													termDetails?.year && (
														<div className="flex">
															<div className="w-28">
																<p className="mb-0 font-bold">Term</p>
															</div>
															<div className="flex w-3/4 flex-col gap-y-1">
																<span>
																	{termDetails?.season} Term {termDetails?.year}{' '}
																	{termDetails?.classLocation ? (
																		`(${termDetails?.classLocation})`
																	) : (
																		<></>
																	)}
																</span>
															</div>
														</div>
													)}
												{termDetails?.status !== TermStatus.Closed && (
													<>
														{/* {termDetails?.startDate &&
															typeof termDetails?.startDate === 'string' && (
																<div className="flex">
																	<div className="w-28">
																		<p className="mb-0 font-bold">Date</p>
																	</div>
																	<div className="flex w-3/4 flex-col gap-y-1">
																		<span>
																			Week commencing {termDetails?.startDate}
																		</span>
																		<span className="text-sm text-default-500">
																			Precise start date to be confirmed
																		</span>
																	</div>
																</div>
															)} */}
														{termDetails?.status !== TermStatus.Full && (
															<>
																<div className="flex">
																	<div className="w-28">
																		<span className="font-bold">
																			Availability
																		</span>
																	</div>
																	<div className="flex w-3/4 flex-col gap-y-1">
																		<span className="font-bold text-warning-600">
																			Limited
																		</span>
																		<span className="text-sm text-default-500">
																			Be quick before we're fully booked!
																		</span>
																	</div>
																</div>
															</>
														)}
													</>
												)}
											</div>
											{termDetails?.status === TermStatus.Full && (
												<div>
													<p>
														In the event that a space becomes available, we will
														be in touch and invite you to enrol.
													</p>
													<p className="mb-0">
														Please feel free to get in touch at{' '}
														<a href="mailto:act@theactorslounge.co.uk">
															act@theactorslounge.co.uk
														</a>{' '}
														if we can be of any assistance.
													</p>
												</div>
											)}
											<div className="col-span-2 flex w-full items-center justify-center gap-x-4">
												{termDetails?.status !== TermStatus.Full && (
													<>
														<Button
															variant="bordered"
															onPress={onBack}
															className="disabled:hidden"
														>
															<FaChevronLeft
																size={12}
																className="text-foreground"
															/>
															Back
														</Button>
														<Button
															color="primary"
															radius="sm"
															variant="solid"
															onClick={onNext}
														>
															Continue
															<FaChevronRight size={12} />
														</Button>
													</>
												)}
												{termDetails?.status === TermStatus.Full && (
													<Button
														variant="bordered"
														className="disabled:hidden"
														href="/"
														as={Link}
													>
														<FaChevronLeft
															size={12}
															className="text-foreground"
														/>
														Back to home page
													</Button>
												)}
											</div>
										</>
									)}
									{error && (
										<>
											<div>
												<h1 className="mb-3 text-3xl text-danger">
													Sorry, but an error has occured
												</h1>
												<p className="mb-0">
													Please go back to check your details and try again. If
													the error persists, please contact us at{' '}
													<a href="mailto:act@theactorslounge.co.uk">
														act@theactorslounge.co.uk
													</a>{' '}
													and we will endevour to assist as soon as possible.
												</p>
											</div>
											<div className="col-span-2 flex w-full items-center justify-center gap-x-4">
												<Button
													variant="bordered"
													onPress={onBack}
													className="disabled:hidden"
												>
													<FaChevronLeft
														size={12}
														className="text-foreground"
													/>
													Back
												</Button>
											</div>
										</>
									)}
								</div>
							</m.div>
						</LazyMotion>
					)}
				</>
			)}
		</div>
	)
})

CheckoutRenewTermAvailability.displayName = 'CheckoutRenewTermAvailability'

export default CheckoutRenewTermAvailability
