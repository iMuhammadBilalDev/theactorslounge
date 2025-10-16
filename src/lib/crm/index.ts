export { clientConfig } from './client'
export {
	addProductToDeal,
	createDeal,
	deleteDeal,
	findCheckoutStartDeal,
	findRenewalDeal,
	updateCheckoutDealToCompleted,
} from './deal.actions'
export {
	fetchBeginnerProductByLocation,
	fetchNextTermProducts,
	fetchProduct,
	fetchProductsFromDeal,
} from './product.actions'
export {
	createPerson,
	fetchPersonFields,
	findPersonByEmail,
	updatePerson,
} from './person.actions'
export { PersonFields } from './person.fields'
export { ProductFields } from './product.fields'
export { ProductModel } from './product.model'
export type { CreatePersonCrmRequest } from './person.actions'
