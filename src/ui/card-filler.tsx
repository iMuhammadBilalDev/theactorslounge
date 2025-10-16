import clsx from 'clsx'

interface Props {
	text: string
	className?: string
}

export type CardFillerProps = React.ComponentPropsWithoutRef<'div'> &
	Partial<Props>

export const CardFiller = (props: CardFillerProps) => {
	const { text, className } = props

	return (
		<div
			className={clsx(
				'flex h-full w-full select-none flex-col items-center justify-center rounded-md border border-butterscotch-600 bg-background p-14 dark:border-0',
				className && className,
			)}
		>
			<span className="text-center text-xl font-bold text-foreground">
				{text}
			</span>
		</div>
	)
}
