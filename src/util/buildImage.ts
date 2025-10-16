import imageUrlBuilder from '@sanity/image-url'
import client from '../lib/sanity/client'
import type { ImageProps } from '@nextui-org/image'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

const builder = imageUrlBuilder(client)

// @ts-ignore (TODO: Resolve `Sanity` namespace/Image type)
export function buildImage(image: SanityImageSource | undefined) {
	if (image) {
		return builder.image(image).quality(75).format('webp')
	}
	return null
}

interface Item {
	image?: SanityImageSource & { alt?: string }
	[key: string]: any
}

export function buildImages(items: Item[]) {
	return items.map((item) => {
		const imageUrl = item.image ? buildImage(item.image)?.url() || '' : ''
		const image: ImageProps = {
			src: imageUrl || undefined,
			alt: item.image?.alt || undefined,
		}
		return {
			...item,
			image: image,
		}
	})
}
