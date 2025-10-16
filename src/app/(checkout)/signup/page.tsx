import Checkout from '@/features/checkout/checkout'
import { getMetadataBaseAndSite } from '@/util/metadata'
import { Suspense } from "react"

type Props = {
	params: { slug?: string }
}

export default async function Page({ params }: Props) {
	return (
		<Suspense fallback={null}>
			<Checkout />
		</Suspense>
	)
}

export async function generateMetadata() {
	const { metadataBase, site } = await getMetadataBaseAndSite()
	const title = `Sign-Up | ${site.titlePublic}`
	const description = `Enrol today and begin your acting journey with The Actor's Lounge`
	const index = false

	return {
		metadataBase,
		title,
		description,
		robots: {
			index,
		},
	}
}
