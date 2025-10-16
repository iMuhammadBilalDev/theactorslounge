'use client'

import Link from 'next/link'
import { Image, Link as UILink } from '@nextui-org/react'
import { useAuth } from '@/context/AuthContext'
import React, { useEffect, useState } from 'react'
import { getProductsAttachedToDeal } from '@/lib/crm/person.actions'
import { Container } from '@/ui/container'
import { Button } from '@nextui-org/button'
import { PersonFields } from '@/lib/crm/person.fields'
import { DealFields } from '@/lib/crm/deal.fields'
import { createStore, useStateMachine } from 'little-state-machine'
import {
	initialCheckoutState,
	updateAction,
} from '@/features/checkout/checkout.session'
import { useRouter } from 'next/navigation'
import { CircularProgress } from '@nextui-org/progress'
import { updateCheckoutStateFunction } from './updateCheckoutState'

createStore(initialCheckoutState)

const Dashboard: React.FC = () => {
	const router = useRouter()
	const [isLoading, setIsLoading] = useState(false)
	const [userProduct, setUserProduct] = useState<any[]>([])
	const { actions, state } = useStateMachine({ updateAction })
	const {
		user,
		getUserFromPipedrive,
		userDealsFromPipedrive,
		isFetchingFromPipedrive,
	} = useAuth()

	useEffect(() => {
		if (
			Object.keys(user.userData).length > 0 &&
			Object.keys(user?.pipedrive).length === 0
		) {
			getUserFromPipedrive()
		}
	}, [user?.userData, user?.pipedrive])

	// Once pipedrive data is available and deals exist, fetch products
	useEffect(() => {
		if (
			user?.pipedrive &&
			userDealsFromPipedrive?.length > 0 &&
			userDealsFromPipedrive[0]?.id
		) {
			fetchProductsAttachedToDeal()
		}
	}, [user?.pipedrive, userDealsFromPipedrive]) // 🔁 Safe dependencies

	// Update checkout state once everything is available
	useEffect(() => {
		if (
			Object.keys(user.pipedrive || {}).length > 0 &&
			Object.keys(user.authUser || {}).length > 0 &&
			Object.keys(user.userData || {}).length > 0
		) {
			actions.updateAction(
				updateCheckoutStateFunction(
					user,
					state,
					PersonFields,
					DealFields,
					userDealsFromPipedrive,
					userProduct,
				),
			)
		}
	}, [user, userDealsFromPipedrive, userProduct])

	const fetchProductsAttachedToDeal = async () => {
		if (!userDealsFromPipedrive?.length || userDealsFromPipedrive[0]?.error)
			return

		setIsLoading(true)

		try {
			const allProducts = await Promise.all(
				userDealsFromPipedrive.map(async (deal: any) => {
					try {
						console.log('fetched')
						const products = await getProductsAttachedToDeal(deal.id)
						return (
							products || [
								{ error: 'We are still reviewing your application!' },
							]
						)
					} catch (err) {
						console.error(`Failed to fetch products for deal ${deal.id}`, err)
						return [{ error: 'We are still reviewing your application!' }]
					}
				}),
			)

			const flatProductList = allProducts.flat()

			if (flatProductList.length === 0) {
				setUserProduct([{ error: 'We are still reviewing your application!' }])
			} else {
				setUserProduct(flatProductList)
			}
		} catch (error) {
			console.error('Unexpected error while fetching products:', error)
			setUserProduct([
				{ error: 'Something went wrong. Please try again later.' },
			])
		} finally {
			setIsLoading(false)
		}
	}

	const handleProceedToCheckout = (product_id: number) => {
		const modifiedProductArray = [{ product_id }]

		actions.updateAction(
			updateCheckoutStateFunction(
				user,
				state,
				PersonFields,
				DealFields,
				userDealsFromPipedrive,
				modifiedProductArray,
			),
		)

		const step =
			state.Checkout.experienceLevel === 'pro'
				? user?.pipedrive[PersonFields.fields.experienceInfo]
					? '3'
					: '2'
				: state.Checkout.english
					? '3'
					: '2'
		const classLocation =
			PersonFields.classLocations.find(
				(e) => e.id == user?.pipedrive[PersonFields.fields.classLocation],
			)?.label || 'Unknown Location'

		localStorage.setItem('from', 'dashboard')

		router.push(`/signup?step=${step}&classLocation=${classLocation}`)
	}

	const getLevelImage = () => {
		switch (PersonFields.getClassLevel(user.pipedrive)) {
			case 2:
				return 'https://cdn.sanity.io/images/shqlxfqc/production/8685c679c3b36339b545d1b20b439aac3a0e0c49-800x500.jpg'
			case 3:
				return 'https://cdn.sanity.io/images/shqlxfqc/production/46ff310057c4a1a6d96bfaf88305be82a91e6ffb-4032x3024.jpg'
			default:
				return 'https://cdn.sanity.io/images/shqlxfqc/production/3c5b94b441bb1393efe72f26d2f780c012f7c19e-800x500.jpg'
		}
	}

	const userHasDeals =
		userDealsFromPipedrive.length > 0 && !userDealsFromPipedrive[0].error

	const classLinks = {
		"bristol-1B": "https://docs.google.com/document/d/1q5At6yPYurjxi1nSeoNTSaXky6K8QNcgQ4EL3h3ijUM",
		"bristol-1A": "https://docs.google.com/document/d/1EZ-qP-WF1ZpuSgM8UmHkpykCNqq-h1u-Tiy2mXN5-OI",
		"bristol-2A": "https://docs.google.com/document/d/1pQcc-2QoZa4OseW0DvMFQ-Hq2IzvNWDdC-q8QhOq6WA",
		"bristol-2B": "https://docs.google.com/document/d/1Yr_KJNcqllqI9_ZbkoTZgXCT1BdtP9bI1bjMCwUEP_0",
		"birmingham-1A": "https://docs.google.com/document/d/1Y2Bvn5xm5bxlKJBanxufuVISsWCIFhOB0v1JjSPa1Ac",
		"cambridge-1A": "https://docs.google.com/document/d/1IW4S9maiTt3kXdLOQS4Oa32Dl3-_2C6F4F1E_t5njBM",
		"cambridge-1B": "https://docs.google.com/document/d/1bX33Y4QvYjTWfaazPRq-FBCHwnSWS3-gDE4uubT8WaU",
		"cambridge-2A": "https://docs.google.com/document/d/1hzsppqqH8sBjQF8nDxwmVMg12b-NZOt4PzHmhBgEBfE",
		"cambridge-2B": "https://docs.google.com/document/d/1R2_b9yyRlu912sRRZEjb2uB2_ie-UtNGIapJJtMrKXk",
		"cambridge-3B": "https://docs.google.com/document/d/1m1uLGSCXN97dO8SfqN4xd4z7HSy6MNFE9u126CzzO5A",
		"cambridge-3A": "https://docs.google.com/document/d/1jJopqPKvnzW31d-gV3CJUmNqCLthsCucDnSTYkURjYI",
		"canterbury-1A": "https://docs.google.com/document/d/1IIupYijF1azlHS5bS2esxtikoCtgeazk8Kc37wZu1j8",
		"canterbury-1B": "https://docs.google.com/document/d/18ZtD39i2TFd4UqP-gHKszjeVDjjWVGRlqBsadI3c9Rs",
		"canterbury-2A": "https://docs.google.com/document/d/1STEV17loN0_wwieAwhr4dJro1_mtvw_vnJDW5RBTG20",
		"canterbury-2B": "https://docs.google.com/document/d/1kKQ2onX3OAs9rlct51xmNb6klSCo6BCg9w8yXiRihYg",
		"canterbury-3A": "https://docs.google.com/document/d/1mBo6JGnTh7Za2qOb8jWBXtqlDrlsylaqPNZCTl_89jc",
		"canterbury-4": "https://docs.google.com/document/d/1_NpH5g0azGYJN5C_XB4px6nTapH7xjIt43XPPieCx_g",
		"colchester-1A": "https://docs.google.com/document/d/1j1gLItsPENK6YpGmqqmr3zRoik1jVLVD9KDss7GXLL0",
		"colchester-1B": "https://docs.google.com/document/d/1tWNrXSS2zyaHGmMpSSbqakN9sDOBk3djoXZqHCdd9Bs",
		"colchester-3A": "https://docs.google.com/document/d/1LTuJhYqIJn1Hb_uPc3WcS5D4IRN3YFD8lGB8SGVN-wU",
		"colchester-3B": "https://docs.google.com/document/d/1h7LIJ8ckPML__h9VqySXAD6eKJ82xt0chbTTBqLeGxw",
		"eastbourne-1A": "https://docs.google.com/document/d/1eGA56j1jLdFCUK1Fm2XPtyGkOjFg7wkqUSby9mM6HvQ",
		"eastbourne-2A": "https://docs.google.com/document/d/1s7fi5Q49Un-pcCNC1sZ5Wp7do9YvCTHvIEUefczfKzA",
		"eastbourne-3A": "https://docs.google.com/document/d/1UQIc48ERObywiEY5h8mbaDOie9vJY_TheAS-zLatETQ",
		"northampton-1A": "https://docs.google.com/document/d/15gw_fbXjIBivL_Imlm2kyzDpT1dYUDe364_84BsIKHQ",
		"northampton-1B": "https://docs.google.com/document/d/1qdoExhrdYjoiqtg4N5VLuhASAQgTL_0IzdLrIwehS_E",
		"norwich-1A": "https://docs.google.com/document/d/1opDnoQO6ezw1LU-JkPdlFNzNCKzjH-7zNDr_dhWE4pg",
		"norwich-1B": "https://docs.google.com/document/d/1G5SE2aYHO8d6Neo_pC6N5WedAb61vTDIEwwRlfuc06g",
		"norwich-2A": "https://docs.google.com/document/d/1Hdlz-Kj1imdeQo1-XDxbhjPtFP7VDrRjQhPIGg4aXkE",
		"norwich-2B": "https://docs.google.com/document/d/1GlMtYpJ-6zx6T5UKm7nKC3hziS8zUUsyFcrcz7l1ORA",
		"norwich-3A": "https://docs.google.com/document/d/14EQBG1ZnvDLtCRKn61TZAR8cq_6mYZ4gpt9p-IBWKeE",
		"oxford-1A": "https://docs.google.com/document/d/16L8Nw-wUOa0PkHO9bqlJ-F5JE6zZ75KLPBTUuMRvR2U",
		"oxford-1B": "https://docs.google.com/document/d/13CKU66iiO0RSk6rky3-xxfjGr3cZvEmBCwzcmAV959o",
		"oxford-2A": "https://docs.google.com/document/d/1_TIeetEbgapKDQueGiV1o0UR6AxTUsZCQ1bNulH1xe4",
		"reading-1A": "https://docs.google.com/document/d/1M08QF8zO98xesQPHUKjC5Uyb753RXwDlGaraZU39S2I",
		"reading-1B": "https://docs.google.com/document/d/1u_s85b26ZNBvVyAE8BDpkSdlRDj-s0z3wtPHLb84nAU",
		"reading-2A": "https://docs.google.com/document/d/1Ln4eN_FMuOYQobbNWi5tLWtmj66aC8O6IbhHrWlEZi4",
		"stratford-upon-avon-1": "https://docs.google.com/document/d/1Ddo2aYrJKjeI4flar7FeTm9-g1eP_EFTcseFGvnj2xw",
		"stratford-upon-avon-2A": "https://docs.google.com/document/d/1Ddo2aYrJKjeI4flar7FeTm9-g1eP_EFTcseFGvnj2xw",
	};
	
	const wonDeal = userDealsFromPipedrive.find((deal: any) => deal.status === 'won')
	const infoGroup = user?.pipedrive[PersonFields.fields.group]
	const infoLevel = PersonFields.getClassLevel(user?.pipedrive)
	const infoLocation = PersonFields.classLocations.find(
		(e) => e.id == user?.pipedrive[PersonFields.fields.classLocation],
	)?.label

	let infoURL = null
	if (infoLevel && infoLocation) {
		// @ts-ignore
		infoURL = classLinks[`${infoLocation?.toLowerCase()}-${infoLevel}${infoGroup}`] ?? null;
	}

	return (
		<Container>
			{isFetchingFromPipedrive || isLoading ? (
				<div className="w-full text-medium text-default-500">
					<div className="flex items-center justify-center gap-x-6">
						<CircularProgress
							size="lg"
							classNames={{
								indicator: 'stroke-primary',
							}}
							aria-label="Loading..."
						/>
						<h1 className="mb-0 text-base md:text-3xl">
							Checking your applications...
						</h1>
					</div>
				</div>
			) : (
				<>
					{userDealsFromPipedrive.length > 0 && (
						<div className="mb-5 flex items-center justify-between md:mb-12">
							<h2>Your Applications</h2>
							{wonDeal && (
								<div className="flex items-center gap-4">
									<Button
										as={UILink}
										color="primary"
										href="/student-handbook"
										radius="sm"
										variant="solid"
									>
										Student Handbook
									</Button>
									{infoURL && (
										<Button
											as={UILink}
											color="primary"
											href={infoURL}
											target={"_blank"}
											radius="sm"
											variant="solid"
										>
											Start of Term Info
										</Button>
									)}
								</div>
							)}
						</div>
					)}

					{!userHasDeals && userDealsFromPipedrive[0]?.error && (
						<div className="flex justify-center px-2">
							<span>
								You don't have any open registrations right now.{' '}
								<Link href="/signup">Apply Today</Link> to continue.
							</span>
						</div>
					)}

					{userHasDeals && (
						<div className="flex flex-col gap-y-8">
							{userDealsFromPipedrive.map((deal: any, index: any) => (
								<div
									key={deal.id}
									className="flex flex-col gap-6 rounded-md border border-butterscotch-600 bg-white p-3 light-alt:bg-sand-800 md:p-6 lg:grid lg:grid-cols-6 lg:gap-x-8"
								>
									<div className="col-span-6">
										<div className="flex flex-col gap-6 sm:flex-row">
											<Image
												src={getLevelImage()}
												className="bg-grey-200 sm:max-w-60"
											/>
											<div className="flex flex-1 flex-col justify-between py-2">
												<div>
													<h3 className="!m-0">
														{PersonFields.classLocations.find(
															(e) =>
																e.id ==
																user?.pipedrive[
																	PersonFields.fields.classLocation
																],
														)?.label || 'Unknown Location'}
														{PersonFields.getClassLevel(user.pipedrive) && (
															<>
																: Level{' '}
																{PersonFields.getClassLevel(user.pipedrive)}
															</>
														)}
													</h3>

													<span className="text-base">
														{user?.pipedrive?.email[0]?.value}
													</span>
												</div>

												{deal.status === 'won' && (
													<span className="text-sm font-semibold text-green-600">
														Congratulations! You are enrolled for the next term.
													</span>
												)}

												{deal.status !== 'won' && (
													<>
														{/* Conditionally show Proceed to Checkout button ONLY on the latest deal (index 0) */}
														{!userProduct[index]?.error && (
															<div className="mt-5 flex flex-col-reverse gap-4 md:mt-0 md:flex-row md:items-center">
																<Button
																	color="primary"
																	onPress={() =>
																		handleProceedToCheckout(
																			userProduct[index]?.product_id,
																		)
																	}
																>
																	Proceed To Checkout
																</Button>
															</div>
														)}

														{/* If there's an error message */}
														{userProduct[index]?.error && (
															<span className="text-sm text-burgundy-500">
																{userProduct[index]?.error}
															</span>
														)}
													</>
												)}
											</div>
										</div>
									</div>
								</div>
							))}
						</div>
					)}
				</>
			)}
		</Container>
	)
}

export default Dashboard
