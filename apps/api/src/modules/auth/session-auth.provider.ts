import {
  AuthenticationRegistry,
  SessionCookieProvider,
  type SessionRecord,
} from '@nestjs/authentication'
import { Injectable } from '@nestjs/common'

import { UsersService } from '../users/users.service.js'
import { PublicUser } from '../users/users.types.js'
import { toPublicUser } from '../users/users.utils.js'

@Injectable()
export class SessionAuth extends SessionCookieProvider<PublicUser> {
  constructor(
    registry: AuthenticationRegistry,
    private readonly usersService: UsersService,
  ) {
    super()
    registry.registerProvider(this)
  }

  async validate(session: SessionRecord) {
    const user = await this.usersService.findById(session.userId)
    if (!user) return null
    return toPublicUser(user)
  }
}
