import Checkout from '@/features/checkout/checkout'
import { getMetadataBaseAndSite } from '@/util/metadata'
import { Suspense } from 'react'

export default async function Page() {
	return (
		<Suspense fallback={null}>
			<Checkout isCompletedEarly={true} />
		</Suspense>
	)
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
