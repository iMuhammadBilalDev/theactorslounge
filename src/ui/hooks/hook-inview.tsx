import { useEffect, useState, useRef, RefObject } from 'react'

const useInView = (
	options?: IntersectionObserverInit,
): [RefObject<HTMLDivElement>, boolean, boolean] => {
	const [isInView, setIsInView] = useState(false)
	const [hasBeenInView, setHasBeenInView] = useState(false)
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				setIsInView(true)
				setHasBeenInView(true)
			} else {
				setIsInView(false)
			}
		}, options)

		if (ref.current) {
			observer.observe(ref.current)
		}

		return () => {
			if (ref.current) {
				observer.unobserve(ref.current)
			}
		}
	}, [options])

	useEffect(() => {
		if (ref.current) {
			const element = ref.current
			const rect = element.getBoundingClientRect()
			if (
				rect.top >= 0 &&
				rect.bottom <=
					(window.innerHeight || document.documentElement.clientHeight)
			) {
				setIsInView(true)
				setHasBeenInView(true)
			}
		}
	}, [])

	return [ref, isInView, hasBeenInView]
}

export default useInView
