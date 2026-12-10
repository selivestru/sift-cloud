import { Injectable } from '@nestjs/common'

import { PrismaService } from '~/infrastructure/prisma/prisma.service.js'

@Injectable()
export class UsersRepository {
  constructor(private readonly prismaService: PrismaService) {}

  findById(id: string) {
    return this.prismaService.user.findUnique({
      where: { id },
    })
  }

  findByEmail(email: string) {
    return this.prismaService.user.findUnique({
      where: { email },
    })
  }

  create(email: string, passwordHash: string) {
    return this.prismaService.user.create({
      data: {
        email,
        passwordHash,
        folders: {
          create: { name: 'My Files' },
        },
      },
    })
  }

  async updatePasswordHash(id: string, passwordHash: string) {
    const { count } = await this.prismaService.user.updateMany({
      where: { id },
      data: { passwordHash },
    })
    return count > 0
  }
}
