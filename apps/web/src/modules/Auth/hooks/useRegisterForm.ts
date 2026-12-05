import { registerSchema, type RegisterFormValues } from '@sift-cloud/shared'
import { useForm } from '@tanstack/react-form'

import { useRegisterMutation } from './useRegisterMutation'

const defaultValues: RegisterFormValues = {
  email: '',
  password: '',
  confirmPassword: '',
}

export const useRegisterForm = () => {
  const mutation = useRegisterMutation()

  const form = useForm({
    defaultValues,
    validators: {
      onChange: registerSchema,
    },
    onSubmit: async ({ value }) => {
      console.log('value', value)
    },
  })

  return { form, mutation }
}
