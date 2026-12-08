import { type LoginFormValues } from '@sift-cloud/shared'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { api } from '~/common/api'

import { meSchema } from '../schemas/me.schema'
import { currentUserQueryOptions } from './useCurrentUser'

export const useLoginMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: ['auth', 'login'],
    networkMode: 'always',
    mutationFn: async (body: LoginFormValues) => {
      return api.post('/auth/login', { json: body }).json(meSchema)
    },
    onSuccess: async (data) => {
      queryClient.setQueryData(currentUserQueryOptions.queryKey, () => data)
    },
  })
}
