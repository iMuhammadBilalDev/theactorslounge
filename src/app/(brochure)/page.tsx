import { fetchSanity, groq } from '@/lib/sanity/fetch'
import { extractMetadata } from '@/util/metadata'
import { BlockRenderer, blocksQuery } from '@/features/blocks'
import type { Page } from '@/lib/sanity.types'

// Revalidate every 7 days to reduce bandwidth usage
export const revalidate = 604800

const pageQuery = groq`
  *[_type == 'page' && isHomePage == true][0]{
    ...,
    ${blocksQuery},
    metadata {
      ...,
      'ogimage': image.asset->url
    }
  }
`

export default async function Page() {
	const page = await getPage()
	return <BlockRenderer blocks={page?.blocks} />
}

async function getPage() {
	return await fetchSanity<Page>(pageQuery)
}

export async function generateMetadata() {
	const page = await getPage()
	return extractMetadata(page)
}
