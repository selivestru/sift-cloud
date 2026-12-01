import { z } from 'zod'

export const meSchema = z.object({
  id: z.string().min(1),
})
