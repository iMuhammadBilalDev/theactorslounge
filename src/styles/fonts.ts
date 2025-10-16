import {
	Inter as FontBody,
	Rubik as FontHeading,
	// Merriweather as FontHeading,
	// Open_Sans as FontBody,
	// Lato as FontBody,
	// Roboto as FontBody,
} from 'next/font/google'

export const fontBody = FontBody({
	subsets: ['latin'],
	weight: '400',
	variable: '--font-body',
})

export const fontHeading = FontHeading({
	subsets: ['latin'],
	weight: '600',
	variable: '--font-heading',
})

export const fontsCn = [fontBody.variable, fontHeading.variable].join(' ')
