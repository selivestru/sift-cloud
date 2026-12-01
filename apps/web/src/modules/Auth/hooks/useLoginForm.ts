import { useForm } from '@tanstack/react-form'

import { loginSchema, type LoginFormValues } from '../schemas/login.schema'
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
      await mutation.mutateAsync(value)
    },
  })

  return { form, mutation }
}
