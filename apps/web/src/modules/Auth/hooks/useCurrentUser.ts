import { queryOptions, useQuery } from '@tanstack/react-query'
import { HTTPError } from 'ky'

import { api } from '~/common/api'

import { meSchema } from '../schemas/me.schema'

export const currentUserQueryOptions = queryOptions({
  queryKey: ['auth', 'me'],
  queryFn: async ({ signal }) => {
    try {
      return await api.get('/auth/me', { signal }).json(meSchema)
    } catch (error) {
      if (error instanceof HTTPError && error.response.status === 401) {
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
