import { isHTTPError, isNetworkError, isTimeoutError } from 'ky'
import { z } from 'zod'

const apiErrorResponseSchema = z.object({
  code: z.string(),
  message: z.string(),
  statusCode: z.int(),
  details: z.unknown().optional(),
})

const validationDetailsSchema = z.array(
  z.object({ path: z.array(z.string()), message: z.string() }),
)

type ApiError =
  | {
      kind: 'http' | 'server'
      status: number
      body: z.infer<typeof apiErrorResponseSchema> | undefined
    }
  | {
      kind: 'validation'
      status: number
      body: z.infer<typeof apiErrorResponseSchema>
      details: z.infer<typeof validationDetailsSchema> | undefined
    }
  | { kind: 'network' | 'timeout' | 'offline' | 'unknown' }

type ApiErrorMessages = {
  codes?: Readonly<Record<string, string>>
  kinds?: Readonly<Partial<Record<ApiError['kind'], string>>>
}

const fallbackMessage = 'Something went wrong. Please try again.'

const defaultMessages: ApiErrorMessages['kinds'] = {
  server: 'The server is temporarily unavailable. Please try again.',
  validation: 'Check the information you entered and try again.',
  network: 'Unable to reach the server. Check your connection and try again.',
  timeout: 'The server took too long to respond. Please try again.',
  offline: 'You’re offline. Check your internet connection and try again.',
}

const normalizeApiError = (error: unknown): ApiError => {
  if (isHTTPError(error)) {
    const { status } = error.response
    const data = apiErrorResponseSchema.safeParse(error.data).data
    const body = data?.statusCode === status ? data : undefined

    if (status >= 500) return { kind: 'server', status, body }
    if (body?.code === 'VALIDATION_ERROR') {
      const details = validationDetailsSchema.safeParse(body.details)
      return {
        kind: 'validation',
        status,
        body,
        details: details.success ? details.data : undefined,
      }
    }
    return { kind: 'http', status, body }
  }

  const isTimeout = isTimeoutError(error)

  if (isTimeout || isNetworkError(error)) {
    if (globalThis.navigator?.onLine === false) return { kind: 'offline' }
    return { kind: isTimeout ? 'timeout' : 'network' }
  }

  return { kind: 'unknown' }
}

const getApiErrorMessage = (error: unknown, { codes, kinds }: ApiErrorMessages = {}) => {
  const apiError = normalizeApiError(error)
  const code = 'body' in apiError ? apiError.body?.code : undefined
  const message =
    code !== undefined && codes && Object.hasOwn(codes, code) ? codes[code] : undefined

  return message ?? kinds?.[apiError.kind] ?? defaultMessages[apiError.kind] ?? fallbackMessage
}

export { getApiErrorMessage, normalizeApiError, type ApiError }
