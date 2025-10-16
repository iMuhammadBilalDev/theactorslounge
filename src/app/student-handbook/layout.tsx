import React from 'react'
import { SiteHeaderBlock } from '@/features/blocks/site-header'
import { SiteFooterBlock } from '@/features/blocks/site-footer'
import { MobileNav } from '@/features/navigation/mobile-nav'
import { fetchSanity, groq } from '@/lib/sanity/fetch'
import type { Site as SiteType } from '@/lib/sanity.types'

const getSiteDocument = async () => {
	return await fetchSanity<SiteType>(
		groq`*[
				_type == 'site' &&
				main == true
			][0]`,
	)
}

export default async function PageLayout({
	children,
}: {
	children: React.ReactNode
}) {
	const siteDoc: SiteType = await getSiteDocument()

	return (
		<div id="js-slideincanvas-containerwrap">
			<MobileNav siteDoc={siteDoc} />
			<div id="js-slideincanvas-pagewrap">
				<SiteHeaderBlock />
				<main>{children}</main>
			</div>
			<SiteFooterBlock useDefaultContent={true} />
		</div>
	)
}
