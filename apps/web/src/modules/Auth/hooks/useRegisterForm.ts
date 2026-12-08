import { registerSchema, type RegisterFormValues } from '@sift-cloud/shared'
import { revalidateLogic, useForm } from '@tanstack/react-form'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

import { getApiErrorMessage, normalizeApiError } from '~/common/api'

import { useRegisterMutation } from './useRegisterMutation'

const defaultValues: RegisterFormValues = {
  email: '',
  password: '',
  confirmPassword: '',
}

export const useRegisterForm = () => {
  const mutation = useRegisterMutation()
  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm({
    defaultValues,
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: registerSchema,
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
      await mutation.mutateAsync(value)
      await navigate({ to: '/app' })
    },
  })

  const submit = async () => {
    if (form.state.isSubmitting) return

    setSubmitError(null)

    const submittedValues = form.state.values

    try {
      await form.handleSubmit()
    } catch (error) {
      if (form.state.values === submittedValues) {
        const apiError = normalizeApiError(error)
        if (apiError.kind === 'validation' && apiError.details?.length) {
          for (const issue of apiError.details) {
            const name = issue.path[0] as keyof RegisterFormValues
            form.setFieldMeta(name, (meta) => ({
              ...meta,
              errorMap: { ...meta.errorMap, onServer: issue },
            }))
          }
          return
        }

        setSubmitError(
          getApiErrorMessage(error, {
            codes: { RESOURCE_CONFLICT: 'This email is already registered.' },
          }),
        )
      }
    }
  }

  return { form, submit, submitError }
}
