import { groq } from 'next-sanity'
import { reviewsBlockQuery } from './reviews'
import { faqsBlockQuery } from './faqs'
import { courseSchedulesBlockQuery } from './course-schedules'
import { schoolLocationsBlockQuery } from './school-locations'

export const blocksQuery = groq`
  blocks[]{
    ...,
    _type == "downloadFile" => {
      ...,
			document {
				title,
				file {
					asset->{
						url
					}
				}
			}
    },
    ${reviewsBlockQuery},
    ${faqsBlockQuery},
    ${courseSchedulesBlockQuery},
    ${schoolLocationsBlockQuery},
  }
`
