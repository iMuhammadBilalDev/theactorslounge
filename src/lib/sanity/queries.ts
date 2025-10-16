import { fetchSanity, groq } from './fetch'
import type { Site } from '@/lib/sanity.types'

export async function getSite() {
	return await fetchSanity<Site>(
		groq`
			*[_type == 'site'][0]{
				...,
				ctas[]{
					...,
					link{
						...,
						internal->{ _type, title, metadata }
					}
				},
				'ogimage': ogimage.asset->url
			}
		`,
		{ tags: ['site'] },
	)
}
