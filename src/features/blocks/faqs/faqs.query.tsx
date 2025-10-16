import { groq } from 'next-sanity'

export const faqsBlockQuery = groq`
  _type == "faqs" => {
    ...,
    questions[]->{
      _id,
      question,
      answer,
      tags[]->{
        _id,
        name
      }
    }
  }
`
