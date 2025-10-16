'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { NextUIProvider } from '@nextui-org/system'
import { AuthProvider } from '../context/AuthContext'  
import { SlideInCanvasProvider } from '@/ui/SlideInCanvas'
import { createStore, StateMachineProvider } from 'little-state-machine'
import { initialCheckoutState } from '@/features/checkout/checkout.session'
import { DevTool as StateMachineDevTool } from 'little-state-machine-devtools'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export interface ProvidersProps {
	children: React.ReactNode
}

export function Providers({ children }: ProvidersProps) {
	const router = useRouter()
	
	createStore(initialCheckoutState)

	return (
		<ErrorBoundary>
			<NextUIProvider locale="en-GB" navigate={router.push}>
				<StateMachineProvider>
					{process.env.NEXT_PUBLIC_FF_STATE_DEBUGGER === 'true' && (
						<StateMachineDevTool />
					)}
					<AuthProvider>
						<SlideInCanvasProvider>{children}</SlideInCanvasProvider>
					</AuthProvider>
				</StateMachineProvider>
			</NextUIProvider>
		</ErrorBoundary>
	)
}
