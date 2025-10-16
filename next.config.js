const { createClient } = require('next-sanity')
const groq = require('groq')

const client = createClient({
	projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
	dataset: 'production',
	apiVersion: '2024-05-01',
	useCdn: true,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'cdn.sanity.io',
			},
			{
				protocol: 'https',
				hostname: 'relume-assets.s3.amazonaws.com',
			},
		],
		formats: ['image/webp', 'image/avif'],
		minimumCacheTTL: 604800, // Cache images for 7 days
		deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
		imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
	},

	// Add webpack configuration to handle chunk loading timeouts
	webpack: (config, { isServer }) => {
		if (!isServer) {
			config.resolve.fallback = {
				...config.resolve.fallback,
				fs: false,
			}
		}
		
		// Increase chunk loading timeout
		config.optimization = {
			...config.optimization,
			splitChunks: {
				...config.optimization.splitChunks,
				cacheGroups: {
					...config.optimization.splitChunks?.cacheGroups,
					default: {
						minChunks: 2,
						priority: -20,
						reuseExistingChunk: true,
					},
				},
			},
		}
		
		return config
	},

	// Add experimental features to improve chunk loading
	experimental: {
		optimizePackageImports: ['@sanity/nextjs-loader'],
	},

	async redirects() {
		// Only fetch redirects in production to reduce build-time bandwidth
		if (process.env.NODE_ENV !== 'production') {
			return []
		}
		
		try {
			// Use cached fetch with 7-day revalidation
			const response = await client.fetch(groq`*[_type == 'site']{
        redirects[] {
          source,
          destination,
          permanent
        }
      }`, {}, {
				next: { revalidate: 604800 } // Cache for 7 days
			})
			const redirects = response[0]?.redirects
			if (!redirects) return []
			return redirects
		} catch (error) {
			console.warn('Failed to fetch redirects from Sanity:', error)
			return []
		}
	},

	async headers() {
		const headers = []
		if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview') {
			headers.push({
				headers: [
					{
						key: 'X-Robots-Tag',
						value: 'noindex',
					},
				],
				source: '/:path*',
			})
		}
		return headers
	},
}

const { withSentryConfig } = require('@sentry/nextjs')

module.exports = withSentryConfig(nextConfig, {
	// For all available options, see:
	// https://github.com/getsentry/sentry-webpack-plugin#options

	org: 'the-actors-lounge',
	project: 'actors-lounge-website',

	// Only print logs for uploading source maps in CI
	silent: !process.env.CI,

	// For all available options, see:
	// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

	// Upload a larger set of source maps for prettier stack traces (increases build time)
	widenClientFileUpload: true,

	// Automatically annotate React components to show their full name in breadcrumbs and session replay
	reactComponentAnnotation: {
		enabled: true,
	},

	// Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
	// This can increase your server load as well as your hosting bill.
	// Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
	// side errors will fail.
	// tunnelRoute: "/monitoring",

	// Hides source maps from generated client bundles
	hideSourceMaps: true,

	// Automatically tree-shake Sentry logger statements to reduce bundle size
	disableLogger: true,

	// Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
	// See the following for more information:
	// https://docs.sentry.io/product/crons/
	// https://vercel.com/docs/cron-jobs
	automaticVercelMonitors: true,
})
