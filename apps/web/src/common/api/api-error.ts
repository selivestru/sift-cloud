import { isHTTPError, isNetworkError, isTimeoutError, SchemaValidationError } from 'ky'

export type ApiErrorKind = 'http' | 'network' | 'timeout' | 'invalid-response' | 'unknown'

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status?: number

  constructor(kind: ApiErrorKind, options?: { status?: number; cause?: unknown }) {
    super('API request failed', { cause: options?.cause })
    this.name = 'ApiError'
    this.kind = kind
    this.status = options?.status
  }
}

export const toApiError = (error: unknown): ApiError => {
  if (isHTTPError(error)) {
    return new ApiError('http', { status: error.response.status, cause: error })
  }
  if (isTimeoutError(error)) return new ApiError('timeout', { cause: error })
  if (isNetworkError(error)) return new ApiError('network', { cause: error })
  if (error instanceof SchemaValidationError || error instanceof SyntaxError) {
    return new ApiError('invalid-response', { cause: error })
  }
  return new ApiError('unknown', { cause: error })
}
