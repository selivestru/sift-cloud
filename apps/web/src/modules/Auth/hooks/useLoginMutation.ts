import { useMutation, useQueryClient } from '@tanstack/react-query'

import { api } from '~/common/api'

import { type LoginFormValues } from '../schemas/login.schema'
import { meSchema } from '../schemas/me.schema'
import { currentUserQueryOptions } from './useCurrentUser'

export const useLoginMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['auth', 'login'],
    mutationFn: async (body: LoginFormValues) => {
      return api.post('/auth/login', { json: body }).json(meSchema)
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(currentUserQueryOptions.queryKey, () => data)
    },
  })
}
