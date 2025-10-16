'use server'

import { fetchSanity, groq } from '@/lib/sanity/fetch'
import type { Review } from '@/lib/sanity.types'

const ALL_REVIEWS_QUERY = groq`
	*[_type == "review"]{
		author->{
			name,
			picture {
				asset->{
					url
				}
			}
		},
    review,
		reviewFull,
		authorSubtitle,
		tags[]->{
			_id,
		}
	}
`

export async function fetchAllReviews(): Promise<Review[]> {
	return await fetchSanity<Review[]>(ALL_REVIEWS_QUERY)
}
