'use client'

import React from 'react'
import { push as Canvas } from 'react-burger-menu'
import { IoClose } from 'react-icons/io5'
import { useSlideInCanvas } from './SlideInCanvasContext'
import clsx from 'clsx'

interface SlideInCanvasProps extends React.HTMLAttributes<HTMLDivElement> {
	children: React.ReactNode,
	right?: boolean
}

export const SlideInCanvas: React.FC<SlideInCanvasProps> = ({
	children,
	className,
	...props
}) => {
	const { isCanvasOpen, setIsCanvasOpen } = useSlideInCanvas()

	return (
		<Canvas
			isOpen={isCanvasOpen}
			onStateChange={({ isOpen }) => setIsCanvasOpen(isOpen)}
			pageWrapId="js-slideincanvas-pagewrap"
			outerContainerId="js-slideincanvas-containerwrap"
			customCrossIcon={<IoClose className="size-6" />}
			{...props}
			className={clsx('bg-background p-6 text-foreground', className)}
			burgerButtonClassName="hidden"
		>
			{children}
		</Canvas>
	)
}

export default SlideInCanvas
