import { Container } from '@/ui/container';
import { BlockBaseProps } from '@/features/blocks/base.types';
import { MeetUs as MeetUsType } from '@/lib/sanity.types';
import React from 'react';

interface Props extends MeetUsType, BlockBaseProps {}

export type MeetUsBlockProps = React.ComponentPropsWithoutRef<'section'> &
	Partial<Props>;

export const MeetUsBlock = (props: MeetUsBlockProps) => {
	const { heading, description, url, subtitle } = props as Props;

	return (
		<Container theme={props.theme} verticalPadding="tight">
			<div className="mx-auto max-w-2xl">
				<div className="block-header mb-12">
					{subtitle && <span className="subtitle">{subtitle}</span>}
					{heading && <h2>{heading}</h2>}
					{description && <p>{description}</p>}
				</div>
				{url && (
					<div>
						<iframe
							src={url}
							title="Actor's Lounge Meeting Scheduler"
							width="100%"
							height="100%"
							className="border-none min-h-screen lg:min-h-[48rem] overflow-hidden"
						></iframe>
					</div>
				)}
			</div>
		</Container>
	);
};

MeetUsBlock.displayName = 'MeetUsBlock';
