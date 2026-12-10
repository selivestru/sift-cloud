import { Module } from '@nestjs/common'

import { PrismaModule } from '~/infrastructure/prisma/prisma.module.js'

import { FoldersController } from './folders.controller.js'
import { FoldersRepository } from './folders.repository.js'
import { FoldersService } from './folders.service.js'

@Module({
  imports: [PrismaModule],
  controllers: [FoldersController],
  providers: [FoldersService, FoldersRepository],
})
export class FoldersModule {}
