import { z } from 'zod'

export const meSchema = z.object({
  data: z.object({
    id: z.uuidv7(),
    email: z.email(),
    createdAt: z.iso.datetime(),
  }),
})

export type User = z.infer<typeof meSchema>
