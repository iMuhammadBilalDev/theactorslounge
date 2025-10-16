'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

interface SlideInCanvasContextType {
	isCanvasOpen: boolean
	setIsCanvasOpen: (isOpen: boolean) => void
}

const SlideInCanvasContext = createContext<
	SlideInCanvasContextType | undefined
>(undefined)

export const SlideInCanvasProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [isCanvasOpen, setIsCanvasOpen] = useState(false)
	const pathname = usePathname()

	// Close canvas on route change
	useEffect(() => {
		setIsCanvasOpen(false)
	}, [pathname])

	return (
		<SlideInCanvasContext.Provider value={{ isCanvasOpen, setIsCanvasOpen }}>
			{children}
		</SlideInCanvasContext.Provider>
	)
}

export const useSlideInCanvas = (): SlideInCanvasContextType => {
	const context = useContext(SlideInCanvasContext)
	if (!context) {
		throw new Error(
			'useSlideInCanvas must be used within a SlideInCanvasProvider',
		)
	}
	return context
}
