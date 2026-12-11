import { z } from 'zod'

const folderIdSchema = z.uuid()

const folderNameSchema = z
  .string()
  .trim()
  .min(1, 'Enter a folder name.')
  .max(255, 'Folder names must be 255 characters or fewer.')
  .refine((name) => !name.includes('\0'), 'Folder names cannot contain a null character.')

const createFolderSchema = z.compile(
  z.object({
    name: folderNameSchema,
    parentId: folderIdSchema.optional(),
  }),
)

type CreateFolder = z.infer<typeof createFolderSchema>

const createFolderFormSchema = z.compile(
  z.object({
    name: folderNameSchema,
  }),
)

type CreateFolderFormValues = z.infer<typeof createFolderFormSchema>

export {
  createFolderFormSchema,
  createFolderSchema,
  folderIdSchema,
  folderNameSchema,
  type CreateFolder,
  type CreateFolderFormValues,
}
