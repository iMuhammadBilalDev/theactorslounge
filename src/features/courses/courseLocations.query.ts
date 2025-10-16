import { groq } from 'next-sanity'

export const courseLocationsQuery = groq`
  courseLocations{
    ...,
  }
`
