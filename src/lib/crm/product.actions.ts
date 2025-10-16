'use server'

import { clientConfig } from './client'
import {
	ProductsApi,
	ProductFieldsApi,
	DealsApi,
	DealFieldsApi,
	DealsApiGetDealProductsRequest,
} from 'pipedrive'
import { ProductModel } from './product.model'
import { DealModel } from './deal.model'
import { DealFields } from './deal.fields'
import { today } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'
import { Logger } from '@/util/logger'
import { augmentError } from '@/util/errors'

const fetchProducts = async (): Promise<ProductModel[] | undefined> => {
	try {
		const productsApi = new ProductsApi(clientConfig)
		const fields = await fetchProductFields()
		const productsRaw = await productsApi.getProducts({
			limit: 200
		})
		if (
			productsRaw?.success &&
			productsRaw?.data &&
			productsRaw?.data?.length > 0 &&
			fields?.data
		) {
			let products = productsRaw.data.map(
				// @ts-expect-error
				(product) => new ProductModel(product, fields.data),
			)
			return products
		} else {
			throw new Error('Could not retrieve products or product fields from CRM')
		}
	} catch (error) {
		Logger.error('Failed to fetch products', error)
	}
}

export const fetchProduct = async (
	productId: number,
): Promise<ProductModel | null> => {
	let productRaw,
		fields: any,
		prod: ProductModel | undefined,
		resultAvailabilityData: ProductModel | undefined = undefined
	try {
		if (!productId) {
			throw new Error('Product ID not provided')
		}
		const productsApi = new ProductsApi(clientConfig)
		fields = await fetchProductFields()
		productRaw = await productsApi.getProduct({ id: productId })
		if (productRaw?.success && productRaw?.data && fields?.data) {
			// @ts-expect-error
			prod = new ProductModel(productRaw.data, fields.data)
			prod = await addProductAvailabilityData(prod)
			return prod
		} else {
			throw new Error(
				'Response data re: Product or Product Fields not available',
			)
		}
	} catch (error) {
		throw augmentError(error, {
			functionName: 'fetchProduct',
			params: { productId },
			vars: { fields, prod, resultAvailabilityData },
			context: { 'Product ID': productId },
			apiResponses: { 'productsApi.getProduct': productRaw },
		})
	}
}

export const fetchBeginnerProductByLocation = async (
	location: string,
): Promise<ProductModel | null> => {
	if (!location) {
		return null
	}
	let products: ProductModel[] | null = null
	let beginnerProduct: ProductModel | null = null
	try {
		products = await fetchNextTermProducts(location)
		if (!products || products.length === 0) {
			return null
		}
		beginnerProduct = products.find((prod) => prod.level === 1) || null
		return beginnerProduct
	} catch (error) {
		throw augmentError(error, {
			functionName: 'fetchBeginnerProductByLocation',
			params: { location },
			vars: { products, beginnerProduct },
		})
	}
}

export const fetchNextTermProducts = async (location: string) => {
	if (!location) return null
	let products = await fetchProducts()
	if (products) {
		products = filterByLocation(products, location)
		if (products && products.length > 0) {
			products = filterByNextTerm(products)
			if (products) {
				for (const prod of products) {
					try {
						await addProductAvailabilityData(prod)
					} catch (error) {
						throw augmentError(error, {
							functionName: 'fetchNextTermProducts',
							params: { location },
							vars: { product: prod },
						})
					}
				}
				return products
			}
		}
	}
	return null
}

export const fetchNextTermYearSeason = async (location: string) => {
	try {
		if (!location) throw new Error('Location not specified')
		let products = await fetchProducts()
		if (!products || products.length === 0)
			throw new Error('Products not returned')

		products = filterByLocation(products, location)
		products = filterByNextTerm(products)
		if (!products || products.length === 0)
			throw new Error('Could not retrieve product to inspect')
		const product = products[0]

		return [product.season, product.startDate.year]
	} catch (error) {
		Logger.error("Could not fetch next term's year and season details", error)
		return [undefined, undefined]
	}
}

const addProductAvailabilityData = async (product: ProductModel) => {
	let dealsRelevant: Array<any> | undefined = undefined
	try {
		const termYear = product.startDate.year
		const season = product.season
		dealsRelevant = await fetchProductCheckoutCompleteDeals(
			product.id,
			termYear,
			season,
		)
		if (dealsRelevant) {
			product.placesTaken = dealsRelevant.length
			product.placesLeft = product.maxStudents - product.placesTaken
		}
		return product
	} catch (error) {
		throw augmentError(error, {
			functionName: 'addProductAvailabilityData',
			params: { product },
			vars: { dealsRelevant },
		})
	}
}

const filterByLocation = (products: ProductModel[], location: string) => {
	if (!location) return products
	const result = products.filter(
		(prod: ProductModel) => prod.location === location,
	)
	return result
}

const filterByNextTerm = (products: ProductModel[]) => {
	try {
		const dateNextTerm: DateValue | null = extractNextTermDate(products)
		if (!dateNextTerm) throw new Error('Could not establish date of next term')
		const result = products.filter(
			(prod) => prod.startDate && prod.startDate?.compare(dateNextTerm) === 0,
		)
		return result
	} catch (error) {
		Logger.error('Failed to filter products by next term', error)
	}
}

const extractNextTermDate = (products: ProductModel[]) => {
	const dateToday: DateValue = today('Europe/London')
	let closest: DateValue | null = null
	for (const prod of products) {
		if (prod.startDate) {
			let compare = prod.startDate?.compare(dateToday)
			const isFutureDate = compare !== undefined && compare > 0
			if (isFutureDate) {
				if (!closest) {
					closest = prod.startDate
				} else {
					compare = prod.startDate?.compare(closest)
					const isCloserDate = compare !== undefined && compare < 0
					if (isCloserDate) closest = prod.startDate
				}
			}
		}
	}
	return closest
}

const fetchProductFields = async () => {
	const fieldsApi = new ProductFieldsApi(clientConfig)
	const fieldsResponse = await fieldsApi.getProductFields()
	if (fieldsResponse.success) {
		return fieldsResponse
	}
	return null
}

const fetchDealFields = async () => {
	const fieldsApi = new DealFieldsApi(clientConfig)
	const fieldsResponse = await fieldsApi.getDealFields()
	if (fieldsResponse.success) {
		return fieldsResponse
	}
	return null
}

const fetchProductCheckoutCompleteDeals = async (
	productID: number,
	year: number,
	season: string,
) => {
	let dealFields: any,
		dealsData = undefined
	try {
		if (!productID || !year || !season)
			throw new Error('Product ID, year or season values not provided')

		const productsApi = new ProductsApi(clientConfig)
		dealFields = await fetchDealFields()
		dealsData = await productsApi.getProductDeals({ id: productID })

		if (!dealsData?.success) {
			throw new Error('productsApi.getProductDeals API call failed')
		}
		if (!dealsData.data || dealsData.data.length === 0) {
			return []
		}

		const dealsCheckoutCompleted = dealsData.data.filter((deal) => {
			const dealTyped = deal as Record<string, any>
			return (
				dealTyped[DealFields.fields.checkoutStatus] === 'Completed' &&
				dealTyped[DealFields.fields.termYear] === year &&
				dealTyped[DealFields.fields.season] === season
			)
		})
		return dealsCheckoutCompleted.map(
			// @ts-expect-error
			(deal) => new DealModel(deal as Record<string, any>, dealFields.data),
		)
	} catch (error) {
		throw augmentError(error, {
			functionName: 'fetchProductCheckoutCompleteDeals',
			params: { productID, year, season },
			vars: { dealFields },
			apiResponses: { 'productsApi.getProductDeals': dealsData },
		})
	}
}

export const fetchProductsFromDeal = async (
	dealId: number,
	limit?: number,
): Promise<ProductModel | ProductModel[] | null> => {
	try {
		if (!dealId) {
			throw new Error('Deal ID not provided')
		}
		const dealApi = new DealsApi(clientConfig)
		const query: DealsApiGetDealProductsRequest = {
			id: dealId,
			include_product_data: 1,
			...(limit && { limit: limit }),
		}
		const response = await dealApi.getDealProducts(query)
		const products = response.data?.map((item) => item.product)
		const fields = await fetchProductFields()
		if (response?.success && products && products.length > 0 && fields?.data) {
			let result
			if (limit === 1) {
				// @ts-expect-error
				result = new ProductModel(products[0], fields.data)
			} else {
				// @ts-expect-error
				result = products.map((prod) => new ProductModel(prod, fields.data))
			}
			return result
		} else {
			throw new Error('CRM query did not return products or product field data')
		}
	} catch (error) {
		Logger.error('Failed to fetch product from specified deal from CRM', error)
		return null
	}
}
