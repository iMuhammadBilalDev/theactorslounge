/**
 * Removes ordinal suffixes (st, nd, rd, th) from the day portion of a date string.
 * Example: "8th January 2024" -> "8 January 2024"
 *
 * @param dateStr - The date string with possible ordinal suffixes.
 * @returns The date string without ordinal suffixes.
 */
export function removeDateOrdinalSuffix(dateStr: string): string {
	return dateStr.replace(/\b(\d+)(st|nd|rd|th)\b/g, '$1')
}

/**
 * Converts a Unix timestamp to a human-readable date string.
 *
 * @param {number | null | undefined} unixTimestamp - The Unix timestamp in seconds.
 * @param {string} [locale='en-GB'] - The locale string for formatting (default is 'en-GB').
 * @param {Intl.DateTimeFormatOptions} [options] - Optional Intl.DateTimeFormat options for customization.
 * @returns {string | undefined} - The formatted date string or undefined if input is invalid.
 */
export function convertUnixTimestampToDate(
	unixTimestamp?: number | null,
	locale: string = 'en-GB',
	options?: Intl.DateTimeFormatOptions,
): string | undefined {
	if (!unixTimestamp) {
		return undefined
	}

	const date = new Date(unixTimestamp * 1000) // Convert seconds to milliseconds

	if (isNaN(date.getTime())) {
		return undefined
	}

	return date.toLocaleString(locale, options)
}
