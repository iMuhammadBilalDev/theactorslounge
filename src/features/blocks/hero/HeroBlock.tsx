'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Button } from '@nextui-org/button'
import {
	Modal,
	ModalBody,
	ModalContent,
	useDisclosure,
} from '@nextui-org/modal'
import { FaPlay } from 'react-icons/fa'
import { BlockBaseProps } from '@/features/blocks/base.types'
import type { HeroHeader as HeroType } from '@/lib/sanity.types'
import { Link } from '@nextui-org/link'
import { Image } from '@nextui-org/image'
import { buildImage } from '@/util'
import clsx from 'clsx'

interface Props extends HeroType, BlockBaseProps {}

export type HeroProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const HeroBlock = (props: HeroProps) => {
	const defaultContent = props.useDefaultContent === true ? HeroDefaults : {}
	const { bgVideo, bgVideoFull, bgImage, title, subtitle, buttonPrimary } = {
		...defaultContent,
		...props,
	} as Props

	const [isVideoPlayingInForeground, setVideoIsPlayingInForeground] =
		useState(false)
	const [hasVideoPlayed, setHasVideoPlayed] = useState(false)
	const { isOpen, onOpen, onClose } = useDisclosure()
	const videoRef = useRef<HTMLVideoElement>(null)

	const handleWatchVideoClick = () => {
		if (window.innerWidth < 768) {
			onOpen()
		} else {
			if (videoRef.current) {
				if (!hasVideoPlayed && bgVideoFull) {
					videoRef.current.src = bgVideoFull
					videoRef.current.currentTime = 0
				}
				videoRef.current.muted = false
				videoRef.current.play()
				setVideoIsPlayingInForeground(true)
				setHasVideoPlayed(true)
			}
		}
	}

	useEffect(() => {
		const videoElement = videoRef.current

		const handlePause = () => {
			setVideoIsPlayingInForeground(false)
		}

		if (videoElement) {
			videoElement.addEventListener('pause', handlePause)

			return () => {
				videoElement.removeEventListener('pause', handlePause)
			}
		}
	}, [])

	const headerHeight = 200

	return (
		<div
			className="relative w-full dark"
			style={{ height: `calc(100vh - ${headerHeight}px)` }}
		>
			<div className="absolute left-0 top-0 h-full w-full bg-black object-cover">
				<video
					ref={videoRef}
					className={`absolute left-0 top-0 h-full w-full object-cover ${
						isVideoPlayingInForeground ? 'cursor-pointer' : 'hidden md:block'
					}`}
					src={bgVideo}
					autoPlay
					loop={!hasVideoPlayed}
					muted
					controls={isVideoPlayingInForeground}
					playsInline
				/>
				{bgImage && (
					<Image
						src={buildImage(bgImage)?.url()}
						className={clsx(
							'absolute left-0 top-0 h-full w-full object-cover data-[loaded=true]:opacity-40',
							isVideoPlayingInForeground ? 'hidden' : 'block md:hidden',
						)}
						alt="Poster"
						radius="none"
						removeWrapper={true}
					/>
				)}
			</div>
			<div
				className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-[5%] text-center text-white transition-opacity duration-500 ${
					isVideoPlayingInForeground
						? 'pointer-events-none opacity-0'
						: 'opacity-100'
				}`}
			>
				<h1 className="text-5xl sm:max-w-4xl sm:text-6xl lg:max-w-5xl xl:text-7xl xl:leading-tight dark:text-white">
					{title}
				</h1>
				<p className="text-xl xl:text-2xl mb-11">{subtitle}</p>
				{title?.trim().toLowerCase().startsWith('discover who you can be') && (
					<p className="text-lg xl:text-xl">
						Watch the video to learn all about The Actor's Lounge
					</p>
				)}
				{title?.trim().toLowerCase().startsWith('discover what makes us unique') && (
					<p className="text-lg xl:text-xl">
						Watch our video to learn more about our values and approach.
					</p>
				)}
				<div className="mt-2 flex gap-4">
					{/*{buttonPrimary &&*/}
					{/*	buttonPrimary.label &&*/}
					{/*	(buttonPrimary.internal || buttonPrimary.external) && (*/}
					{/*		<Button*/}
					{/*			href={buttonPrimary.external}*/}
					{/*			color="primary"*/}
					{/*			radius="sm"*/}
					{/*			as={Link}*/}
					{/*		>*/}
					{/*			{buttonPrimary.label}*/}
					{/*		</Button>*/}
					{/*	)}*/}
					{hasVideoPlayed ? (
						<Button
							color="primary"
							radius="sm"
							variant="light"
							startContent={<FaPlay />}
							onPress={handleWatchVideoClick}
						>
							Resume Video
						</Button>
					) : (
						<Button
							color="primary"
							className="bg-gold-400 text-primary-foreground hover:text-white hover:bg-white/20"
							radius="sm"
							// variant="light"
							startContent={<FaPlay />}
							onPress={handleWatchVideoClick}
						>
							Watch Intro Video
						</Button>
					)}
				</div>
			</div>
			<div
				className={`absolute left-0 top-0 h-full w-full bg-black transition-opacity duration-500 ${
					isVideoPlayingInForeground
						? '-z-10 opacity-0'
						: 'opacity-20 md:opacity-55'
				}`}
			></div>

			<Modal
				isOpen={isOpen}
				onOpenChange={onClose}
				placement="center"
				classNames={{
					body: 'p-2 bg-burgundy-700',
				}}
			>
				<ModalContent>
					{(onClose) => (
						<>
							<ModalBody>
								<video
									src={bgVideoFull}
									controls
									autoPlay
									style={{ width: '100%' }}
								/>
							</ModalBody>
						</>
					)}
				</ModalContent>
			</Modal>
		</div>
	)
}

export const HeroDefaults: HeroProps = {
	bgVideo: '/placeholder/hero.mp4',
	bgVideoFull: '/placeholder/hero-sample.mp4',
	title: 'Lorem ipsum dolor sit amet',
	subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
}
