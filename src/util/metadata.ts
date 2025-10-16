import { getSite } from '@/lib/sanity/queries'
import type { Metadata } from 'next'
import type { Site, Page, Course } from '@/lib/sanity.types'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'

export async function extractMetadata(page: Page | Course): Promise<Metadata> {
	const site = await getSite()
	const BASE_URL = process.env.NEXT_PUBLIC_BASEURL || ''

	let title = site.titlePublic
	const description = page?._type === 'page' ? page?.metaDescription ?? '' : ''
	const index = page?._type === 'course' ? true : !!!page?.noIndex

	let pageTitle =
		page?._type === 'page' ? page?.metaTitle ?? page?.title : page?.title
	if (!!pageTitle) {
		if (page?._type === 'course') {
			title = `${pageTitle} | ${title}`
		} else {
			title = !page.isHomePage ? `${pageTitle} | ${title}` : site.titlePublic
		}
	}

	return {
		metadataBase: new URL(BASE_URL),
		title,
		description,
		robots: {
			index,
		},
		// openGraph: {
		// 	type: 'website',
		// 	url: `${page.description}${page.slug}`,
		// 	title,
		// 	description,
		// 	images: ogimage || site.ogimage,
		// },
		// alternates: {
		// 	canonical: `${page.description}${page.slug}`,
		// 	types: {
		// 		'application/rss+xml': '/blog/rss.xml',
		// 	},
		// },
	}
}

export async function getMetadataBaseAndSite(): Promise<{
	metadataBase: URL
	site: { titlePublic: string }
}> {
	const BASE_URL = process.env.NEXT_PUBLIC_BASEURL
	const defaultUrl = 'https://www.theactorslounge.co.uk'
	let site: { titlePublic: string }
	let metadataBase: URL

	try {
		const fetchedSite = await getSite()
		site = {
			titlePublic: fetchedSite.titlePublic || "The Actor's Lounge",
		}
	} catch (error) {
		const augmentedError = augmentError(error, {
			functionName: 'getMetadataBaseAndSite',
			extra: { action: 'Fetching site data for metadata' },
		})
		Logger.error('Failed to fetch site data', augmentedError)
		site = { titlePublic: "The Actor's Lounge" }
	}

	try {
		metadataBase = new URL(BASE_URL || defaultUrl)
	} catch (error) {
		const augmentedError = augmentError(error, {
			functionName: 'getMetadataBaseAndSite',
			vars: { BASE_URL, defaultUrl },
		})
		Logger.error('Invalid BASE_URL', augmentedError)
		metadataBase = new URL(defaultUrl)
	}

	return { metadataBase, site }
}
