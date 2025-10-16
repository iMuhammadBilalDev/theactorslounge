import type {
	Reviews as ReviewsBase,
	Review as ReviewBase,
	ReviewTag,
	Person,
} from '@/lib/sanity.types'
import { BlockBaseProps } from '@/features/blocks/base.types'

export type Review = Omit<ReviewBase, 'author' | 'tags'> & {
	author?: Person
	tags?: ReviewTag[]
}

export type Reviews = Omit<ReviewsBase, 'reviews'> & {
	reviews?: Review[]
}

export type ReviewsBlockProps = React.ComponentPropsWithoutRef<'section'> &
	BlockBaseProps &
	Partial<Reviews> & {
		allReviews?: Review[]
	}
