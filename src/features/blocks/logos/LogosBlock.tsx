import React from 'react'
import { Container } from '@/ui/container'
import { Image } from '@nextui-org/image'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { buildImage } from '@/util'
import Link from 'next/link'
import { BiSolidStar } from 'react-icons/bi'

interface ImageProps {
	src: string
	alt?: string
}

interface Props extends BlockBaseProps {
	logos: ImageProps[]
	text?: string
}

export type LogosBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const LogosBlock = (props: LogosBlockProps) => {
	const defaultContent = props.useDefaultContent === true ? LogosDefaults : {}
	const { logos, text } = {
		...defaultContent,
		...props,
	} as Props

	return (
		<div>
			<Container
				theme="black"
				className="dark:bg-grey-900"
				verticalPadding="tightest"
			>
				<div className="flex flex-col md:flex-row items-center justify-between gap-x-4 gap-y-2">
					{logos.length === 1 && logos[0] && (
						<Link
							href="/career-help"
							className="flex flex-col items-center justify-center gap-x-8 gap-y-4 py-4 text-center hover:no-underline md:flex-row md:text-left"
						>
							<Image
								src={buildImage(logos[0])?.url()}
								alt={logos[0].alt}
								radius="none"
								removeWrapper={true}
							/>
							{text && <p className="mb-0 black:text-grey-300">{text}</p>}
						</Link>
					)}
					{logos.length > 1 && (
						<div className="flex flex-col items-center justify-center gap-y-6 py-4 text-center">
							<div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6">
								{logos.map((logo, index) => (
									<React.Fragment key={index}>
										<Image
											src={buildImage(logo.src)?.url()}
											alt={logo.alt}
											radius="none"
											removeWrapper={true}
										/>
									</React.Fragment>
								))}
							</div>
							{text && <p className="mb-0 black:text-grey-300">{text}</p>}
						</div>
					)}
					<Link
						href="https://www.google.com/search?q=the+actors+lounge&oq=the+actors+lounge+&gs_lcrp=EgZjaHJvbWUyCggAEEUYFhgeGDkyBwgBEAAYgAQyBggCEEUYOzIGCAMQRRg7MgcIBBAAGIAEMgcIBRAAGIAEMgYIBhBFGD0yBggHEEUYPdIBCTE5MDE3ajBqNKgCALACAQ&sourceid=chrome&ie=UTF-8#lrd=0x47decbf13d0a457f:0x2966f0bc28a148c4,1,,,,"
						target="_blank"
						className="flex flex-col items-center justify-center gap-x-4 gap-y-2 py-2 text-center hover:no-underline md:flex-row md:text-left"
					>
						<div className="flex items-center gap-2 text-center hover:no-underline">
							<Image
								src="/images/google-logo.svg"
								alt="Google"
								radius="none"
								width={120}
								removeWrapper={true}
							/>
							<p className="mb-0 font-semibold text-lg">Reviews</p>
						</div>
						<div className="flex items-center gap-1 text-center">
							{Array(5)
								.fill(null)
								.map((_, starIndex) => (
									<BiSolidStar
										key={starIndex}
										className="size-6 text-gold-600 dark:text-gold-500"
									/>
								))}
						</div>
					</Link>
				</div>
			</Container>
			<Container className="bg-gold-400" verticalPadding="tightest">
				<div className="w-full py-2 text-center text-xl font-semibold text-primary">
					<em>NEXT COURSES BEGINNING w/c 22nd SEPTEMBER</em>
				</div>
			</Container>
		</div>
	)
}

export const LogosDefaults: LogosBlockProps = {
	logos: [{ src: '/placeholder/logo-spotlight.png' }],
	text: 'Certified by the worldwide industry-standard casting platform',
}

LogosBlock.displayName = 'LogosBlock'
