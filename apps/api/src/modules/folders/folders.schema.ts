import { z } from 'zod'

const folderIdSchema = z.uuid()

const createFolderSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .refine((name) => !name.includes('\0')),
  parentId: folderIdSchema.optional(),
})

type CreateFolder = z.infer<typeof createFolderSchema>

export { createFolderSchema, folderIdSchema, type CreateFolder }
