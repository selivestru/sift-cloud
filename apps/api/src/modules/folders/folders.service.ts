import { Injectable, NotFoundException } from '@nestjs/common'
import { type CreateFolder } from '@sift-cloud/shared'

import { FoldersRepository } from './folders.repository.js'

@Injectable()
export class FoldersService {
  constructor(private readonly foldersRepository: FoldersRepository) {}

  async findOne(ownerId: string, id: string) {
    const folder = await this.foldersRepository.findOne(ownerId, id)

    if (!folder) throw new NotFoundException('Folder not found')

    return folder
  }

  async create(ownerId: string, input: CreateFolder) {
    const parent = await this.foldersRepository.findOne(ownerId, input.parentId)

    if (!parent) throw new NotFoundException('Folder not found')

    return this.foldersRepository.create(ownerId, parent.id, input.name)
  }
}
