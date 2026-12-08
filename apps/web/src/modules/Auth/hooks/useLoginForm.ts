import { loginSchema, type LoginFormValues } from '@sift-cloud/shared'
import { revalidateLogic, useForm } from '@tanstack/react-form'
import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

import { getApiErrorMessage } from '~/common/api'

import { useLoginMutation } from './useLoginMutation'

const defaultValues: LoginFormValues = {
  email: '',
  password: '',
}

export const useLoginForm = () => {
  const mutation = useLoginMutation()
  const navigate = useNavigate()
  const [submitError, setSubmitError] = useState<string | null>(null)

  const form = useForm({
    defaultValues,
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: loginSchema,
    },
    listeners: {
      onChange: () => setSubmitError(null),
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
        setSubmitError(
          getApiErrorMessage(error, {
            codes: { INVALID_CREDENTIALS: 'Invalid email or password.' },
          }),
        )
      }
    }
  }

  return { form, submit, submitError }
}
