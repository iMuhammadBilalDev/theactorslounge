import client from '@/lib/sanity/client'
import { fetchSanity, groq } from '@/lib/sanity/fetch'
import { notFound } from 'next/navigation'
import { BlockRenderer, blocksQuery } from '@/features/blocks'
import type { Page } from '@/lib/sanity.types'
import { BreadcrumbBar } from '@/features/navigation'
import { extractMetadata } from '@/util/metadata'
import React from 'react'
import { CourseRenderer, courseQuery, courseLocationsQuery } from '@/features/courses'
import { ProgrammeRenderer, programmeQuery} from '@/features/programmes'

// Revalidate every 7 days to reduce bandwidth usage
export const revalidate = 604800

type Props = {
	params: { slug?: string[] }
}

const pageQuery = groq`
  *[
    _type == 'page' &&
    select(
      defined(parent->slug.current) => parent->slug.current + '/' + slug.current,
      slug.current
    ) == $slug
  ][0]{
    ...,
    "slug": slug.current,
    "fullSlug": select(
      defined(parent->slug.current) => parent->slug.current + '/' + slug.current,
      slug.current
    ),
    parent->{
      "parentSlug": parent->slug.current
    },
    ${blocksQuery},
    ${programmeQuery},
    ${courseQuery},
    ${courseLocationsQuery},
    metadata {
      ...,
      'ogimage': image.asset->url
    }
  }
`

export default async function Page({ params }: Props) {
	const page = await getPage(params)

	if (!page) notFound()

	return (
		<>
			<BreadcrumbBar crumbs={page.breadcrumbs} currentPageTitle={page.title} />
			{page.contentType === 'programme' && page.programme && <ProgrammeRenderer programme={page.programme} />}
			{page.contentType === 'course' && <CourseRenderer page={page} />}
			{page.contentType !== 'programme' && page.contentType !== 'course' && <BlockRenderer blocks={page?.blocks} />}
		</>
	)
}

async function getPage(params: Props['params']) {
	const slugString = params.slug?.join('/') || ''
	return await fetchSanity<Page>(pageQuery, {
		params: { slug: slugString },
	})
}

export async function generateStaticParams() {
	const slugs = await fetchSanity<string[]>(
		groq`*[
      _type == 'page' &&
      isHomePage != true &&
      defined(slug.current) &&
      !(slug.current in ['index', '404'])
    ]{
      "fullSlug": coalesce(
        parent->slug.current + '/' + slug.current, // Concatenate parent slug with current slug
        slug.current
      )
    }.fullSlug`,
	)

	return slugs.map((slug) => ({
		slug: slug.split('/'),
	}))
}

export async function generateMetadata({ params }: Props) {
	const page = await getPage(params)
	return extractMetadata(page)
}
