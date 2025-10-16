import { groq } from 'next-sanity'

export const courseQuery = groq`
  course->{
    ...,
    "slug": slug.current,
    "title": title,
    "faqs": faqs[]->{
      _id,
      question,
      answer,
      tags[]->{
        _id,
        name
      }
    },
  }
`
