import { CurrentUser } from '@nestjs/authentication'
import { Body, Controller, Post } from '@nestjs/common'
import { createFolderSchema, type CreateFolder } from '@sift-cloud/shared'

import { type PublicUser } from '../users/users.types.js'
import { FoldersService } from './folders.service.js'

@Controller('folders')
export class FoldersController {
  constructor(private readonly foldersService: FoldersService) {}

  @Post()
  create(
    @CurrentUser() user: PublicUser,
    @Body({ schema: createFolderSchema }) body: CreateFolder,
  ) {
    return this.foldersService.create(user.id, body)
  }
}
