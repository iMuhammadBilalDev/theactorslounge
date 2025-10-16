import { Logger } from '@/util/logger'

export type ErrorWithContext = Error & {
	context?: Record<string, any>
	extra?: Record<string, any>
}

export const augmentError = (
	error: unknown,
	options?: {
		functionName?: string
		params?: Record<string, any>
		vars?: Record<string, any>
		apiResponses?: Record<string, any>
		context?: Record<string, any>
		extra?: Record<string, any>
	},
): ErrorWithContext => {
	const err =
		error instanceof Error ? error : new Error('An unknown error occurred')
	const augmentedError = err as ErrorWithContext
	const presetContext: Record<string, any> = { ...augmentedError.context }

	if (!presetContext['Function Info']?.functionName && options?.functionName) {
		presetContext['Function Info'] = {
			...(presetContext['Function Info'] || {}),
			functionName: options.functionName,
		}
	}
	if (options?.params) {
		presetContext['Function Info'] = {
			...(presetContext['Function Info'] || {}),
			params: JSON.parse(JSON.stringify(options.params)),
		}
	}
	if (options?.vars) {
		presetContext['Variables'] = {
			...(presetContext['Variables'] || {}),
			...options.vars,
		}
	}
	if (options?.apiResponses) {
		presetContext['API Responses'] = {
			...(presetContext['API Responses'] || {}),
			...options.apiResponses,
		}
	}
	if (options?.context) {
		Object.assign(presetContext, options.context)
	}
	augmentedError.context = presetContext

	if (options?.extra) {
		augmentedError.extra = { ...augmentedError.extra, ...options.extra }
	}
	return augmentedError
}

export function withErrorHandler<T extends (...args: any[]) => Promise<any>>(
	action: T,
	functionName: string,
): T {
	return (async (...args: Parameters<T>): Promise<ReturnType<T>> => {
		try {
			return await action(...args)
		} catch (error) {
			if (error instanceof Error && (error as any).logged) {
				throw error
			}
			const augmentedError = augmentError(error, {
				functionName,
				params: args,
			})
			;(augmentedError as any).logged = true
			Logger.error('Unhandled error in server action', augmentedError)
			throw augmentedError
		}
	}) as T
}
