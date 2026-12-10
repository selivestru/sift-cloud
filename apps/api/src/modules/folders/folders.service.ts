import { Injectable, NotFoundException } from '@nestjs/common'

import { FoldersRepository } from './folders.repository.js'
import { type CreateFolder } from './folders.schema.js'

@Injectable()
export class FoldersService {
  constructor(private readonly foldersRepository: FoldersRepository) {}

  findAll(ownerId: string) {
    return this.foldersRepository.findAll(ownerId)
  }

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
