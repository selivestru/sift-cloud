import { queryOptions, useQuery } from '@tanstack/react-query'

import { api, normalizeApiError } from '~/common/api'

import { meSchema } from '../schemas/me.schema'

export const currentUserQueryOptions = queryOptions({
  queryKey: ['auth', 'me'],
  networkMode: 'always',
  queryFn: async ({ signal }) => {
    try {
      return await api.get('/auth/me', { signal }).json(meSchema)
    } catch (error) {
      const apiError = normalizeApiError(error)
      if ('status' in apiError && apiError.status === 401) {
        return null
      }
      throw error
    }
  },
  staleTime: 60_000,
})

export const useCurrentUser = () => {
  return useQuery(currentUserQueryOptions)
}
