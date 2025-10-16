import { groq } from 'next-sanity'

export const schoolLocationsBlockQuery = groq`
	_type == "schoolLocations" => {
		...,
		schools[]->{
			city,
			url
		},
  }
`
