import { Module } from '@nestjs/common'

import { RedisModule } from '~/infrastructure/redis/redis.module.js'

import { UsersModule } from '../users/users.module.js'
import { AuthController } from './auth.controller.js'
import { AuthService } from './auth.service.js'
import { RedisSessionStore } from './redis-session.store.js'
import { SessionAuth } from './session-auth.provider.js'

@Module({
  imports: [UsersModule, RedisModule],
  controllers: [AuthController],
  providers: [AuthService, SessionAuth, RedisSessionStore],
})
export class AuthModule {}
