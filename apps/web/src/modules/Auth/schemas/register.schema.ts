import { z } from 'zod'

import { emailValueSchema, passwordValueSchema } from '~/common/schemas/form.schema'

export const registerSchema = z
  .object({
    email: emailValueSchema,
    password: passwordValueSchema,
    confirmPassword: passwordValueSchema,
  })
  .refine((values) => values.password === values.confirmPassword, {
    error: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

export type RegisterFormValues = z.infer<typeof registerSchema>
