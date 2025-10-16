import CheckoutRenew from '@/features/checkout/renew/checkout-renew'
import { getMetadataBaseAndSite } from '@/util/metadata'

export default async function Page() {
	return <CheckoutRenew isCompleted={true} />
}

export async function generateMetadata() {
	const { metadataBase, site } = await getMetadataBaseAndSite()
	const title = `Checkout | ${site.titlePublic}`
	const description = ``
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
