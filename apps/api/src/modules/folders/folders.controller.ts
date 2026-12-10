import { CurrentUser } from '@nestjs/authentication'
import { Body, Controller, Get, Param, Post } from '@nestjs/common'

import { type PublicUser } from '../users/users.types.js'
import { createFolderSchema, folderIdSchema, type CreateFolder } from './folders.schema.js'
import { FoldersService } from './folders.service.js'

@Controller('folders')
export class FoldersController {
  constructor(private readonly folders: FoldersService) {}

  @Get()
  findAll(@CurrentUser() user: PublicUser) {
    return this.folders.findAll(user.id)
  }

  @Get(':id')
  findOne(@CurrentUser() user: PublicUser, @Param('id', { schema: folderIdSchema }) id: string) {
    return this.folders.findOne(user.id, id)
  }

  @Post()
  create(
    @CurrentUser() user: PublicUser,
    @Body({ schema: createFolderSchema }) body: CreateFolder,
  ) {
    return this.folders.create(user.id, body)
  }
}
