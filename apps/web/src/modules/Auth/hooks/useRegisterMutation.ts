import { type RegisterFormValues } from '@sift-cloud/shared'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { api } from '~/common/api'

import { meSchema } from '../schemas/me.schema'
import { currentUserQueryOptions } from './useCurrentUser'

export const useRegisterMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['auth', 'register'],
    networkMode: 'always',
    mutationFn: async (body: RegisterFormValues) => {
      return api.post('/auth/register', { json: body }).json(meSchema)
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(currentUserQueryOptions.queryKey, () => data)
    },
  })
}
