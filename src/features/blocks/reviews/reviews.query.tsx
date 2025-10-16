import { groq } from 'next-sanity'

export const reviewsBlockQuery = groq`
  _type == "reviews" => {
    ...,
    tags[]->{
      _ref
    },
    selectedReviews[]->{
      _id,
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
    }
  }
`
