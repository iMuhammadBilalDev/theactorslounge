import type { Metadata } from 'next'
import '@/styles/global.css'
import { Toaster } from 'sonner'
import { Providers } from './providers'
import { fontsCn } from '@/styles/fonts'
import { draftMode } from 'next/headers'
import { VisualEditing } from 'next-sanity'
import { GoogleTagManager } from '@next/third-parties/google'

export const metadata: Metadata = {
	title: "The Actor's Lounge",
	description: 'Professional acting training and development',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html suppressHydrationWarning lang="en" className={`${fontsCn} scroll-smooth`}>
			{process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER && (
				<GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER} />
			)}
			<body className="min-h-screen bg-background font-sans antialiased">
				<Providers>{children}</Providers>
				{draftMode().isEnabled && <VisualEditing />}
				<Toaster />
			</body>
		</html>
	)
}