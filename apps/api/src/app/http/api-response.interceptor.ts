import { type ServerResponse } from 'node:http'

import {
  type CallHandler,
  type ExecutionContext,
  HttpStatus,
  Injectable,
  type NestInterceptor,
  StreamableFile,
} from '@nestjs/common'
import { REDIRECT_METADATA, RENDER_METADATA, SSE_METADATA } from '@nestjs/common/constants.js'
import { Reflector } from '@nestjs/core'
import { map } from 'rxjs'

@Injectable()
export class ApiResponseInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler) {
    const handler = context.getHandler()
    const isNonJsonHandler = [REDIRECT_METADATA, RENDER_METADATA, SSE_METADATA].some((key) =>
      this.reflector.get(key, handler),
    )

    if (isNonJsonHandler) return next.handle()

    const response = context.switchToHttp().getResponse<ServerResponse>()

    return next.handle().pipe(
      map((data) => {
        const { statusCode } = response

        if (statusCode === HttpStatus.NO_CONTENT || statusCode === HttpStatus.RESET_CONTENT) {
          return undefined
        }

        if (
          statusCode < HttpStatus.OK ||
          statusCode >= HttpStatus.AMBIGUOUS ||
          data instanceof StreamableFile
        ) {
          return data
        }

        return { data: data ?? null }
      }),
    )
  }
}
