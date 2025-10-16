import { Container } from '@/ui/container'
import { BlockBaseProps } from '@/features/blocks/base.types'
import { DownloadFile as DownloadFileType } from '@/lib/sanity.types'
import React from 'react'
import { Button } from '@nextui-org/button'
import { FaDownload } from 'react-icons/fa6'

interface Props extends DownloadFileType, BlockBaseProps {}

export type DownloadFileBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>

export const DownloadFileBlock = (props: DownloadFileBlockProps) => {
	const { heading, subtitle, paragraph, document } = props as Props

	console.log(paragraph)

	return (
		<Container theme={props.theme}>
			<div className="mx-auto max-w-2xl">
				<div className="block-header mb-12">
					{subtitle && <span className="subtitle">{subtitle}</span>}
					{heading && <h4 className="mt-0">{heading}</h4>}
					{paragraph && <p>{paragraph}</p>}
				</div>
				{document && document?.file?.asset?.url && (
					<div className="flex items-center justify-center">
						<a href={document.file.asset.url} target="_blank" download>
							<Button color="primary" variant="solid">
								{document.title} <FaDownload />
							</Button>
						</a>
					</div>
				)}
			</div>
		</Container>
	)
}

DownloadFileBlock.displayName = 'DownloadFileBlock'
