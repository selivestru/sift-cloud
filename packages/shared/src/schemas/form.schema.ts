import { z } from 'zod'

export const emailValueSchema = z.email({ error: 'Enter a valid email address.' })

export const emailSchema = z.object({ email: emailValueSchema })

export const passwordValueSchema = z
  .string()
  .min(8, { error: 'Password must be at least 8 characters.' })
  .max(64, { error: 'Password must be at most 64 characters.' })

export const passwordSchema = z.object({ password: passwordValueSchema })

export const loginSchema = z.compile(
  z.object({
    email: emailValueSchema,
    password: passwordValueSchema,
  }),
)

export type LoginFormValues = z.infer<typeof loginSchema>

export const registerSchema = z.compile(
  z
    .object({
      email: emailValueSchema,
      password: passwordValueSchema,
      confirmPassword: passwordValueSchema,
    })
    .refine(({ password, confirmPassword }) => password === confirmPassword, {
      error: 'Passwords do not match.',
      path: ['confirmPassword'],
    }),
)

export type RegisterFormValues = z.infer<typeof registerSchema>
