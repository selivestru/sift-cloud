import { PasswordHasher } from '@nestjs/authentication'
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'
import { type LoginFormValues, type RegisterFormValues } from '@sift-cloud/shared'

import { UsersService } from '../users/users.service.js'

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async register(body: RegisterFormValues) {
    const existing = await this.usersService.findByEmail(body.email)

    if (existing) {
      throw new ConflictException('Email already registered', {
        errorCode: 'RESOURCE_CONFLICT',
      })
    }

    const passwordHash = await this.passwordHasher.hash(body.password)

    return this.usersService.create(body.email, passwordHash)
  }

  async login(body: LoginFormValues) {
    const existing = await this.usersService.findByEmail(body.email)

    const valid = await this.passwordHasher.verify(body.password, existing?.passwordHash)

    if (!valid || !existing?.passwordHash) {
      throw new UnauthorizedException('Invalid email or password', {
        errorCode: 'INVALID_CREDENTIALS',
      })
    }

    const needsRehash = this.passwordHasher.needsRehash(existing.passwordHash)

    if (needsRehash) {
      const passwordHash = await this.passwordHasher.hash(body.password)
      const updated = await this.usersService.updatePasswordHash(existing.id, passwordHash)

      if (!updated) {
        throw new UnauthorizedException('Invalid email or password', {
          errorCode: 'INVALID_CREDENTIALS',
        })
      }
    }

    return existing
  }
}
