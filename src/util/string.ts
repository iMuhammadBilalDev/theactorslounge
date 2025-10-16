export const camelCaseToNormal = (str: string) => {
	if (typeof str !== 'string') return str
	const result = str.replace(/([A-Z])/g, ' $1')
	return result.charAt(0).toUpperCase() + result.slice(1)
}
