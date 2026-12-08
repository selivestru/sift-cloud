import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Redis } from 'ioredis'

import { Env } from '~/app/env.schema.js'

@Injectable()
export class RedisService extends Redis {
  constructor(configService: ConfigService<Env, true>) {
    super(configService.get('REDIS_URL', { infer: true }))
  }
}
