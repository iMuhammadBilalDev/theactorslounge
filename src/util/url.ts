export const urlIsValid = (url: string) => {
	// (https://www.freecodecamp.org/news/check-if-a-javascript-string-is-a-url)
	const urlPattern = new RegExp(
		'^(https?:\\/\\/)?' + // protocol
			'((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
			'((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
			'(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
			'(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
			'(\\#[-a-z\\d_]*)?$',
		'i', // fragment locator
	)
	return !!urlPattern.test(url)
}

/**
 * Prepends the base URL to the given URL if it does not already start with it.
 * @param url - The URL to transform.
 * @param baseUrl - The base URL to prepend.
 * @returns The transformed URL with the base URL prepended.
 */
export const prependBaseUrl = (url: string, baseUrl: string): string => {
	if (url.startsWith(baseUrl)) {
		return url
	}
	return `${baseUrl}${url}`
}

/**
 * Strips the base URL from the given URL if it starts with it.
 * @param url - The URL to strip the base URL from.
 * @param baseUrl - The base URL to strip.
 * @returns The URL without the base URL.
 */
export const stripBaseUrl = (url: string, baseUrl: string): string => {
	if (url.startsWith(baseUrl)) {
		return url.replace(baseUrl, '')
	}
	return url
}
