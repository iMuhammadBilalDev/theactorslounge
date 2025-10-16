export const formatPrice = (figure: number) => {
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'GBP',
	}).format(figure)
}
