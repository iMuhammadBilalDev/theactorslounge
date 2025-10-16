'use client'

import React from 'react'
import { HiOutlineMenu } from 'react-icons/hi'
import { useSlideInCanvas } from '@/ui/SlideInCanvas'

interface MobileNavToggleButtonProps
	extends React.HTMLAttributes<HTMLButtonElement> { }

export const MobileNavToggleButton: React.FC<MobileNavToggleButtonProps> = ({
	className,
	...props
}) => {
	const { isCanvasOpen, setIsCanvasOpen } = useSlideInCanvas()
	const toggleMenu = () => setIsCanvasOpen(!isCanvasOpen)

	return (
		<button className={className} {...props} onClick={toggleMenu}>
			<HiOutlineMenu className="size-8" />
		</button>
	)
}
