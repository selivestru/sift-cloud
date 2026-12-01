import { z } from 'zod'

export const emailValueSchema = z.email({ error: 'Enter a valid email address.' })

export const emailSchema = z.object({ email: emailValueSchema })

export const passwordValueSchema = z
  .string()
  .min(8, { error: 'Password must be at least 8 characters.' })
  .max(64, { error: 'Password must be at most 64 characters.' })

export const passwordSchema = z.object({ password: passwordValueSchema })
