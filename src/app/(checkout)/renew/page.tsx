import CheckoutRenew from '@/features/checkout/renew/checkout-renew'
import { getMetadataBaseAndSite } from '@/util/metadata'
import { Suspense } from "react"

type Props = {
	params: { slug?: string }
}

export default async function Page({ params }: Props) {
	return (
		<Suspense fallback={null}>
			<CheckoutRenew />
		</Suspense>
	)
}

export async function generateMetadata() {
	const { metadataBase, site } = await getMetadataBaseAndSite()
	const title = `Renew | ${site.titlePublic}`
	const description = `Continue your acting journey with The Actor's Lounge`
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
