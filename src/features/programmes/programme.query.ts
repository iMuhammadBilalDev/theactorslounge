import { groq } from 'next-sanity'
import { faqsBlockQuery } from '../blocks/faqs'

export const programmeQuery = groq`
  programme {
    ...,
    courseSchedule-> {
      ...,
      course-> {
        ...,
        parts[] { ..., description[] { ..., children[] } },
        images[] { ..., asset-> }
      },
      venue-> { ... }
    },
    faqs[] { ${faqsBlockQuery} },
    tutors {
      ...,
      tabs[] {
        ...,
        image {
          ...,
          asset->
        }
      }
    }
  }
`
