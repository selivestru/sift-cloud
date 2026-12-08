import { CurrentUser, Public, SignInService } from '@nestjs/authentication'
import { Body, Controller, Get, Post } from '@nestjs/common'
import {
  type LoginFormValues,
  loginSchema,
  type RegisterFormValues,
  registerSchema,
} from '@sift-cloud/shared'

import { type PublicUser } from '../users/users.types.js'
import { toPublicUser } from '../users/users.utils.js'
import { AuthService } from './auth.service.js'

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly signInService: SignInService,
  ) {}

  @Public()
  @Post('sign-up')
  async signUp(@Body({ schema: registerSchema }) body: RegisterFormValues) {
    const user = await this.authService.register(body)
    await this.signInService.signIn(user.id, { method: 'password' })
    return toPublicUser(user)
  }

  @Public()
  @Post('sign-in')
  async signIn(@Body({ schema: loginSchema }) body: LoginFormValues) {
    const user = await this.authService.login(body)
    await this.signInService.signIn(user.id, { method: 'password' })
    return toPublicUser(user)
  }

  @Get('me')
  me(@CurrentUser() user: PublicUser) {
    return user
  }
}
