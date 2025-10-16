'use server'

import { fetchNextTermProducts, fetchProduct } from '@/lib/crm'
import { AvailabilityResultModel } from '@/features/availability'
import { ProductModel } from '@/lib/crm/product.model'
import { augmentError } from '@/util/errors'

export const fetchAvailability = async ({
	location,
	productId,
}: {
	location?: string
	productId?: number
}): Promise<any> => {
	let products: Array<ProductModel> | null | undefined = undefined
	let prod: any | undefined = undefined

	try {
		if (!productId) {
			// Availability for next term products
			if (!location) {
				throw new Error('Location not provided')
			}
			products = await fetchNextTermProducts(location)
			if (!products || products.length === 0) {
				throw new Error('Could not fetch next term products')
			}
		} else {
			// Availability for given product
			prod = await fetchProduct(productId)
			if (prod) {
				products = [prod]
			} else {
				throw new Error('Could not fetch product by ID')
			}
		}
		if (products && products.length > 0) {
			const model = new AvailabilityResultModel(products)
			return model.toViewModel()
		}
		return null
	} catch (error) {
		throw augmentError(error, {
			functionName: 'fetchAvailability',
			params: { location, productId },
			vars: { products, prod },
		})
	}
}
