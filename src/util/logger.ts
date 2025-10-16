import * as Sentry from '@sentry/nextjs'
import type { ErrorWithContext } from '@/util/errors'

type LogLevel = 'info' | 'warn' | 'error'

export class Logger {
	private static environment = process.env.NODE_ENV || 'production'

	private static shouldLog(level: LogLevel): boolean {
		const isDevelopment = this.environment === 'development'
		if (isDevelopment) {
			return true
		} else {
			return level !== 'info' // Skip 'info' logs in production
		}
	}

	static info(message: string): void {
		if (this.shouldLog('info')) {
			console.info(message)
		}
	}

	static warn(message: string): void {
		if (this.shouldLog('warn')) {
			console.warn(message)
		}
	}

	static error(
		message: string,
		error?: unknown,
		options?: {
			context?: Record<string, { [key: string]: any }>
			extra?: Record<string, any>
		},
	): void {
		const errorToCapture: ErrorWithContext =
			error instanceof Error ? (error as ErrorWithContext) : new Error(message)

		const contexts: Record<string, { [key: string]: any }> = {
			...errorToCapture.context,
			...options?.context,
		}
		const extras = { ...errorToCapture.extra, ...options?.extra }

		Sentry.withScope((scope) => {
			scope.setLevel('error')
			scope.setExtra('logMessage', message)
			if (extras && Object.keys(extras).length > 0) {
				scope.setExtras(extras)
			}
			if (contexts && Object.keys(contexts).length > 0) {
				Object.entries(contexts).forEach(([contextName, contextData]) => {
					scope.setContext(contextName, contextData)
				})
			}
			Sentry.captureException(errorToCapture)
		})
		console.error(message, errorToCapture)
	}
}

export default Logger
