import { Radio } from '@nextui-org/radio'
import type { RadioProps } from '@nextui-org/radio'
import clsx from 'clsx'

export const RadioLarge = (props: RadioProps) => {
	const { children, ...otherProps } = props
	return (
		<Radio
			{...otherProps}
			classNames={{
				base: clsx(
					'inline-flex m-0 bg-default-100 hover:bg-grey-100 items-center justify-between border-2 select-none',
					'flex-row-reverse cursor-pointer rounded-lg gap-4 p-4',
					'data-[selected=true]:border-secondary border-grey-200',
					'text-left',
					'data-[invalid=true]:bg-danger-50 data-[invalid=true]:border-danger',
				),
				description:
					'text-xs text-grey-700 mt-1 group-data-[invalid=true]:text-danger',
				wrapper: 'group-data-[selected=true]:border-secondary',
				control:
					'bg-secondary border-secondary data-[selected=true]:border-secondary',
			}}
		>
			{children}
		</Radio>
	)
}
