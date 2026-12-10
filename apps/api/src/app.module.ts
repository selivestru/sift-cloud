import { AuthenticationModule } from '@nestjs/authentication'
import { BadRequestException, Module, StandardSchemaValidationPipe } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core'
import { LoggerModule, type Params } from 'nestjs-pino'

import { type Env, envSchema } from './app/env.schema.js'
import { ApiExceptionFilter } from './app/http/api-exception.filter.js'
import { ApiResponseInterceptor } from './app/http/api-response.interceptor.js'
import { PrismaModule } from './infrastructure/prisma/prisma.module.js'
import { RedisModule } from './infrastructure/redis/redis.module.js'
import { AuthModule } from './modules/auth/auth.module.js'
import { FoldersModule } from './modules/folders/folders.module.js'
import { UsersModule } from './modules/users/users.module.js'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
      skipProcessEnv: true,
    }),
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Env, true>): Params => ({
        pinoHttp: {
          transport:
            configService.get('NODE_ENV', { infer: true }) === 'development'
              ? { target: 'pino-pretty', options: { colorize: true } }
              : undefined,
          serializers: {
            req: (req) => ({
              id: req.id,
              method: req.method,
              url: req.url?.split('?')[0],
            }),
            res: (res) => ({ statusCode: res.statusCode }),
          },
          customLogLevel: (_req, res, error) => {
            if (error || res.statusCode >= 500) return 'error'
            if (res.statusCode >= 400) return 'warn'
            return 'info'
          },
        },
      }),
    }),
    AuthenticationModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Env, true>) => ({
        session: {
          absoluteTtl: '7d',
          idleTtl: '1d',
          trustedOrigins: configService.get('ORIGIN', { infer: true }),
        },
      }),
    }),
    PrismaModule,
    RedisModule,
    AuthModule,
    UsersModule,
    FoldersModule,
  ],
  controllers: [],
  providers: [
    { provide: APP_FILTER, useClass: ApiExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: ApiResponseInterceptor },
    {
      provide: APP_PIPE,
      useValue: new StandardSchemaValidationPipe({
        exceptionFactory: (issues) =>
          new BadRequestException(
            {
              message: 'Request validation failed',
              details: issues.map(({ message, path }) => ({
                path: (path ?? []).map((segment) => {
                  const key = typeof segment === 'object' ? segment.key : segment
                  return String(key)
                }),
                message,
              })),
            },
            { errorCode: 'VALIDATION_ERROR' },
          ),
      }),
    },
  ],
})
export class AppModule {}
