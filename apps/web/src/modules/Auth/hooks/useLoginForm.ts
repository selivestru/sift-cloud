import { loginSchema, type LoginFormValues } from '@sift-cloud/shared'
import { useForm } from '@tanstack/react-form'

import { useLoginMutation } from './useLoginMutation'

const defaultValues: LoginFormValues = {
  email: '',
  password: '',
}

export const useLoginForm = () => {
  const mutation = useLoginMutation()

  const form = useForm({
    defaultValues,
    validators: {
      onChange: loginSchema,
    },
    onSubmit: async ({ value }) => {
      console.log('value', value)
    },
  })

  return { form, mutation }
}
