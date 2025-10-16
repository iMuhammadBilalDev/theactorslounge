export const framerTransitions = {
	enter: (direction: number) => ({
		y: direction > 0 ? 30 : -30,
		opacity: 0,
	}),
	center: {
		zIndex: 1,
		y: 0,
		opacity: 1,
	},
	exit: (direction: number) => ({
		zIndex: 0,
		y: direction < 0 ? 30 : -30,
		opacity: 0,
	}),
}
