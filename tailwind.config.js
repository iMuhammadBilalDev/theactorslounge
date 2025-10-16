import { nextui } from '@nextui-org/theme'
import colors from 'tailwindcss/colors'
// import plugin from 'tailwindcss';

const colours = {
	...colors,
	primary: '#92193D',
	burgundy: {
		100: '#F9D4D0',
		200: '#F4A3A3',
		300: '#DE6F7B',
		400: '#BD475F',
		500: '#92193D',
		// 500: '#740724',
		600: '#7D123C',
		700: '#690C3A',
		800: '#540735',
		900: '#460431',
	},
	sand: {
		100: '#8F8C83',
		200: '#A7A499',
		300: '#BFBBAF',
		400: '#D7D3C5',
		500: '#EFEADB',
		600: '#F2EEE2',
		700: '#F5F2E9',
		800: '#F9F7F1',
		900: '#FCFBF8',
	},
	pink: {
		100: '#FCD4DC',
		200: '#FAAAC1',
		300: '#F07EAA',
		400: '#E25B9D',
		500: '#cf2b8b',
		600: '#B21F83',
		700: '#951579',
		800: '#780D6B',
		900: '#630861',
	},
	gold: {
		100: '#FEF8CD',
		200: '#FEF09D',
		300: '#FCE56B',
		400: '#FADA46',
		500: '#F7C80B',
		600: '#D4A708',
		700: '#B18805',
		800: '#8F6A03',
		900: '#765502',
	},
	butterscotch: {
		100: '#FFFEF8',
		200: '#FFFDF1',
		300: '#FFFBEA',
		400: '#FFFAE4',
		500: '#FFF8DC',
		600: '#DBCEA0',
		700: '#B7A66E',
		800: '#937F46',
		900: '#7A632A',
	},
	green: {
		100: '#D1FAE3',
		200: '#A6F6D1',
		300: '#74E4BB',
		400: '#4ECAA8',
		500: '#1FA78F',
		600: '#168F85',
		700: '#0F7678',
		800: '#095760',
		900: '#054150',
	},
	black: '#000000',
	white: '#FFFFFF',
	grey: {
		50: '#F7F7F7',
		100: '#EBEBEB',
		200: '#D6D6D6',
		300: '#C2C2C2',
		400: '#ADADAD',
		500: '#999999',
		600: '#858585',
		700: '#707070',
		800: '#5C5C5C',
		900: '#474747',
		950: '#333333',
	},
	transparent: 'transparent',
}

const coloursSemantic = {
	primary: '',
	accent: '',
	body: '',
	border: '',
	cta: colours.burgundy['500'],
	ctaText: colours.white,
	ctaSecondary: '',
	background: '',
}

/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/features/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/ui/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/thirdparty/**/*.{js,ts,jsx,tsx,mdx}',
		'./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
	],
	theme: {
		colors: colours,
		extend: {
			fontFamily: {
				body: ['var(--font-body)'],
				heading: ['var(--font-heading)'],
			},
			keyframes: {
				enterFromRight: {
					from: { opacity: '0', transform: 'translateX(200px)' },
					to: { opacity: '1', transform: 'translateX(0)' },
				},
				enterFromLeft: {
					from: { opacity: '0', transform: 'translateX(-200px)' },
					to: { opacity: '1', transform: 'translateX(0)' },
				},
				exitToRight: {
					from: { opacity: '1', transform: 'translateX(0)' },
					to: { opacity: '0', transform: 'translateX(200px)' },
				},
				exitToLeft: {
					from: { opacity: '1', transform: 'translateX(0)' },
					to: { opacity: '0', transform: 'translateX(-200px)' },
				},
				scaleIn: {
					from: { opacity: '0', transform: 'rotateX(-10deg) scale(0.9)' },
					to: { opacity: '1', transform: 'rotateX(0deg) scale(1)' },
				},
				scaleOut: {
					from: { opacity: '1', transform: 'rotateX(0deg) scale(1)' },
					to: { opacity: '0', transform: 'rotateX(-10deg) scale(0.95)' },
				},
				fadeIn: {
					from: { opacity: '0' },
					to: { opacity: '1' },
				},
				fadeOut: {
					from: { opacity: '1' },
					to: { opacity: '0' },
				},
			},
			animation: {
				scaleIn: 'scaleIn 200ms ease',
				scaleOut: 'scaleOut 200ms ease',
				fadeIn: 'fadeIn 200ms ease',
				fadeOut: 'fadeOut 200ms ease',
				enterFromLeft: 'enterFromLeft 250ms ease',
				enterFromRight: 'enterFromRight 250ms ease',
				exitToLeft: 'exitToLeft 250ms ease',
				exitToRight: 'exitToRight 250ms ease',
			},
			listStyleType: {
				dash: "'- '",
			},
		},
	},
	darkMode: 'selector',
	plugins: [
		nextui({
			themes: {
				light: {
					colors: {
						background: colours.white,
						foreground: colours.black,
						primary: {
							DEFAULT: coloursSemantic.cta,
							foreground: colours.white,
						},
						secondary: {
							DEFAULT: colours.gold['700'],
						},
					},
				},
				'light-alt': {
					extend: 'light',
					colors: {
						// background: colours.sand['500'],
						background: colours.grey['50'],
						foreground: colours.black,
						primary: {
							DEFAULT: coloursSemantic.cta,
							foreground: coloursSemantic.ctaText,
						},
						secondary: {
							DEFAULT: colours.gold['700'],
						},
					},
				},
				dark: {
					colors: {
						background: colours.burgundy['500'],
						foreground: colours.white,
						primary: {
							DEFAULT: colours.white,
							foreground: colours.burgundy['500'],
						},
						secondary: {
							DEFAULT: colours.gold['700'],
						},
					},
				},
				black: {
					colors: {
						background: colours.grey['950'],
						foreground: colours.white,
					},
				},
			},
		}),
	],
	// plugins: [
	//   plugin(({ matchUtilities }) => {
	//     matchUtilities({
	//       perspective: (value) => ({
	//         perspective: value,
	//       }),
	//     });
	//   }),
	// ],
}
