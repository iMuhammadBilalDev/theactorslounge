import type { Link as LinkType } from '@/lib/sanity.types'
import type { LinkProps } from '@nextui-org/link'
import { urlIsValid } from '@/util'

export const buildLink = (link?: LinkType): LinkProps => {
	if (link && link.label) {
		// @ts-ignore (TODO: internal links/slugs)
		if (link.internal?.slug || typeof link.external === 'string') {
			if (link.type === 'internal') {
				return {
					// @ts-ignore (TODO: internal links/slugs)
					href: link.internal?.slug,
				}
			}
			if (
				link.type === 'external' &&
				link.external
				// && urlIsValid(link.external) (TODO: Restore when not using external field for temp relative URLs)
			) {
				return {
					href: link.external,
					// target: '_blank', // (TODO: Restore when not using external field for temp relative URLs)
				}
			}
		}
	}
	return {
		style: { display: 'none' },
	}
}
