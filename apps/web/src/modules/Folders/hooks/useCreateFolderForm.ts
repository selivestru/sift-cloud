import {
  createFolderFormSchema,
  type CreateFolder,
  type CreateFolderFormValues,
} from '@sift-cloud/shared'
import { revalidateLogic, useForm } from '@tanstack/react-form'
import { useRouterState } from '@tanstack/react-router'
import { useState } from 'react'
import { z } from 'zod'

import { getApiErrorMessage, normalizeApiError } from '~/common/api'

import { useCreateFolderMutation } from './useCreateFolderMutation'

const defaultValues = {
  name: 'Untitled',
}

const parentIdSchema = z.uuidv7()

export const useCreateFolderForm = (onSuccess: () => void) => {
  const mutation = useCreateFolderMutation()
  const [submitError, setSubmitError] = useState<string | null>(null)
  const parentId = useRouterState({
    select: (state) => {
      const match = state.matches.find((item) => item.routeId === '/app/folders/$id')
      return match && 'id' in match.params ? match.params.id : null
    },
  })

  const form = useForm({
    defaultValues,
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: createFolderFormSchema,
    },
    listeners: {
      onChange: ({ fieldApi }) => {
        setSubmitError(null)
        fieldApi.setMeta((meta) => ({
          ...meta,
          errorMap: { ...meta.errorMap, onServer: undefined },
        }))
      },
    },
    onSubmit: async ({ value }) => {
      const submittedValues = form.state.values
      setSubmitError(null)

      if (parentId !== null && !parentIdSchema.safeParse(parentId).success) {
        setSubmitError('Invalid parent folder ID.')
        return
      }

      try {
        const body: CreateFolder = {
          name: value.name,
          parentId: parentId ?? undefined,
        }

        await mutation.mutateAsync(body)

        onSuccess()
      } catch (error) {
        if (form.state.values === submittedValues) {
          const apiError = normalizeApiError(error)

          if (apiError.kind === 'validation' && apiError.details?.length) {
            for (const issue of apiError.details) {
              const name = issue.path[0] as keyof CreateFolderFormValues
              form.setFieldMeta(name, (meta) => ({
                ...meta,
                errorMap: { ...meta.errorMap, onServer: issue },
              }))
            }
            return
          }

          setSubmitError(
            getApiErrorMessage(error, {
              codes: { NOT_FOUND: 'Folder not found' },
            }),
          )
        }
      }
    },
  })

  return { form, submitError }
}
