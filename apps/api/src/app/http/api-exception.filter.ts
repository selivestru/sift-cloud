import { STATUS_CODES } from 'node:http'

import { type ArgumentsHost, Catch, HttpException, HttpStatus, Logger } from '@nestjs/common'
import { BaseExceptionFilter, HttpAdapterHost } from '@nestjs/core'

import { Prisma } from '../../generated/prisma/client.js'

const PRISMA_ERRORS = {
  P2002: {
    status: HttpStatus.CONFLICT,
    code: 'RESOURCE_CONFLICT',
    message: 'Resource already exists',
  },
  P2025: { status: HttpStatus.NOT_FOUND, code: 'NOT_FOUND', message: 'Resource not found' },
  P2003: {
    status: HttpStatus.CONFLICT,
    code: 'FOREIGN_KEY_VIOLATION',
    message: 'Related resource conflict',
  },
}

interface ApiErrorResponse {
  message: string
  code: string
  statusCode: number
  details?: unknown
}

@Catch()
export class ApiExceptionFilter extends BaseExceptionFilter<unknown> {
  private readonly logger = new Logger(ApiExceptionFilter.name)

  constructor(private readonly adapterHost: HttpAdapterHost) {
    super()
  }

  override catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.adapterHost
    const response = host.switchToHttp().getResponse()
    const body = this.toResponse(exception)

    if (body.statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(exception)
    }

    if (httpAdapter.isHeadersSent(response)) {
      httpAdapter.end(response)
      return
    }

    httpAdapter.reply(response, body, body.statusCode)
  }

  private toResponse(exception: unknown): ApiErrorResponse {
    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      const mapped = PRISMA_ERRORS[exception.code as keyof typeof PRISMA_ERRORS]

      if (mapped) {
        const body: ApiErrorResponse = {
          statusCode: mapped.status,
          code: mapped.code,
          message: mapped.message,
        }

        const target = exception.meta?.target

        if (exception.code === 'P2002' && Array.isArray(target)) {
          body.details = { fields: target }
        }

        return body
      }
    }

    const httpException = exception instanceof HttpException ? exception : undefined
    const httpError = !httpException && this.isHttpError(exception) ? exception : undefined
    const statusCode =
      httpException?.getStatus() ?? httpError?.statusCode ?? HttpStatus.INTERNAL_SERVER_ERROR

    const body: ApiErrorResponse = {
      message: STATUS_CODES[statusCode] ?? 'Request failed',
      code: HttpStatus[statusCode] ?? `HTTP_${statusCode}`,
      statusCode,
    }

    if (statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
      return body
    }

    if (!httpException) {
      if (httpError) body.message = this.getHttpErrorMessage(httpError)
      return body
    }

    body.code = httpException.errorCode ?? body.code

    if (!(httpException.cause instanceof SyntaxError) && httpException.message) {
      body.message = httpException.message
    }

    const payload = httpException.getResponse()

    if (typeof payload === 'object' && 'details' in payload && payload.details !== undefined) {
      body.details = payload.details
    }

    return body
  }
}
