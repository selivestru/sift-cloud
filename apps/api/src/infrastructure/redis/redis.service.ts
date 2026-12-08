import { Injectable, Logger, type OnApplicationShutdown } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Redis } from 'ioredis'

import { type Env } from '~/app/env.schema.js'

@Injectable()
export class RedisService extends Redis implements OnApplicationShutdown {
  constructor(configService: ConfigService<Env, true>) {
    super(configService.get('REDIS_URL', { infer: true }), {
      enableOfflineQueue: false,
      autoResendUnfulfilledCommands: false,
      commandTimeout: 2000,
      connectTimeout: 2000,
    })
    const logger = new Logger(RedisService.name)
    this.on('error', (error) => logger.warn(`Redis connection error: ${error.message}`))
  }

  onApplicationShutdown() {
    this.disconnect()
  }
}
