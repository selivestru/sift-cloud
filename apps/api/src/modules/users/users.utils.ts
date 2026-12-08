import { User } from '~/generated/prisma/client.js'

import { PublicUser } from './users.types.js'

export const toPublicUser = (user: User): PublicUser => {
  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
  }
}
