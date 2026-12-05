import { Injectable } from '@nestjs/common'

import { UsersRepository } from './users.repository.js'

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  findById(id: string) {
    return this.usersRepository.findById(id)
  }

  findByEmail(email: string) {
    return this.usersRepository.findByEmail(email)
  }

  create(email: string, passwordHash: string) {
    return this.usersRepository.create(email, passwordHash)
  }

  updatePasswordHash(id: string, passwordHash: string) {
    return this.usersRepository.updatePasswordHash(id, passwordHash)
  }
}
