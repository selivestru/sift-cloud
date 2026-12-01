import { z } from 'zod'

import { emailValueSchema, passwordValueSchema } from '~/common/schemas/form.schema'

export const loginSchema = z.object({
  email: emailValueSchema,
  password: passwordValueSchema,
})

export type LoginFormValues = z.infer<typeof loginSchema>
