import { fetchSanity, groq } from '@/lib/sanity/fetch'
// import { BASE_URL } from '@/lib/processUrl'
import type { MetadataRoute } from 'next'

// Revalidate sitemap every 7 days
export const revalidate = 604800

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const allPages = await fetchSanity<Record<string, MetadataRoute.Sitemap>>(
		groq`{
			'pages': *[
				_type == 'page' &&
				!(metadata.slug.current in ['404']) &&
				metadata.noIndex != true
			]|order(metadata.slug.current){
				'url': $baseUrl + select(metadata.slug.current == 'index' => '', metadata.slug.current),
				'lastModified': _updatedAt,
				'priority': select(
					metadata.slug.current == 'index' => 1,
					0.5
				),
			},
			'posts': *[_type == 'blog.post' && metadata.noIndex != true]|order(name){
				'url': $baseUrl + 'blog/' + metadata.slug.current,
				'lastModified': _updatedAt,
				'priority': 0.4
			}
		}`,
		{
			params: {
				// baseUrl: BASE_URL + '/',
				baseUrl: '/',
			},
		},
	)

	return Object.values(allPages).flat()
}
