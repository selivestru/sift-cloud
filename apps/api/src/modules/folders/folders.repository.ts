import { Injectable } from '@nestjs/common'

import { Prisma, type Folder } from '~/generated/prisma/client.js'
import { PrismaService } from '~/infrastructure/prisma/prisma.service.js'

@Injectable()
export class FoldersRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll(ownerId: string): Promise<Folder[]> {
    return this.prisma.$queryRaw<Folder[]>(Prisma.sql`
      ${this.visibleFolders(ownerId)}
      SELECT * FROM visible_folders ORDER BY "createdAt", "id"
    `)
  }

  async findOne(ownerId: string, id?: string): Promise<Folder | null> {
    const folders = await this.prisma.$queryRaw<Folder[]>(Prisma.sql`
      ${this.visibleFolders(ownerId)}
      SELECT * FROM visible_folders
      WHERE ${id === undefined ? Prisma.sql`"parentId" IS NULL` : Prisma.sql`"id" = ${id}`}
    `)
    return folders.at(0) ?? null
  }

  create(ownerId: string, parentId: string, name: string) {
    return this.prisma.folder.create({
      data: { ownerId, parentId, name },
    })
  }

  private visibleFolders(ownerId: string) {
    return Prisma.sql`
      WITH RECURSIVE visible_folders AS (
        SELECT "id", "name", "ownerId", "parentId", "createdAt", "updatedAt", "deletedAt"
        FROM "Folder"
        WHERE "ownerId" = ${ownerId} AND "parentId" IS NULL AND "deletedAt" IS NULL
        UNION
        SELECT child."id", child."name", child."ownerId", child."parentId",
               child."createdAt", child."updatedAt", child."deletedAt"
        FROM "Folder" AS child
        JOIN visible_folders AS parent
          ON child."parentId" = parent."id" AND child."ownerId" = parent."ownerId"
        WHERE child."deletedAt" IS NULL
      )
    `
  }
}
