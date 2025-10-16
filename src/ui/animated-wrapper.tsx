'use client'

import { motion } from 'framer-motion'
import useInView from './hooks/hook-inview'
import { ReactNode } from 'react'

interface Props {
	children: ReactNode
	direction?: 'up' | 'down' | 'left' | 'right'
	speed?: 'slow' | 'fast'
	distance?: 'short'
	className?: string
}

export type AnimatedWrapperProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const AnimatedWrapper: React.FC<AnimatedWrapperProps> = ({
	children,
	direction,
	speed,
	distance,
	className,
	style,
}) => {
	const [ref, isInView, hasBeenInView] = useInView({
		threshold: 0.1,
	})

	const getInitialStyle = () => {
		switch (direction) {
			case 'up':
				return { opacity: 0, y: getDistance() }
			case 'down':
				return { opacity: 0, y: -getDistance() }
			case 'left':
				return { opacity: 0, x: getDistance() }
			case 'right':
				return { opacity: 0, x: -getDistance() }
			default:
				return { opacity: 0 }
		}
	}

	const getAnimateStyle = () => {
		if (isInView || hasBeenInView) {
			return { opacity: 1, x: 0, y: 0 }
		} else {
			return getInitialStyle()
		}
	}

	const getSpeed = () => {
		switch (speed) {
			case 'slow':
				return 1
			case 'fast':
				return 0.2
			default:
				return 0.5
		}
	}

	const getDistance = () => {
		switch (distance) {
			case 'short':
				return 25
			default:
				return 50
		}
	}

	return (
		<motion.div
			ref={ref}
			initial={getInitialStyle()}
			animate={getAnimateStyle()}
			transition={{ duration: getSpeed() }}
			className={className}
			style={style}
		>
			{children}
		</motion.div>
	)
}
