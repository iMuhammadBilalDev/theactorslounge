import { groq } from 'next-sanity'

export const courseSchedulesBlockQuery = groq`
  _type == "courseSchedules" => {
    ...,
    items[]->{
      'title': course->title,
      'description': course->intro,
      'image': course->images[0],
      price,
      startDate,
      duration,
      daysTimes,
      courseLink,
      'venue': venue->name
    }
  }
`
