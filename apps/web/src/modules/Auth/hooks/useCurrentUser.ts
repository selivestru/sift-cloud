import { queryOptions, useQuery } from '@tanstack/react-query'

import { api } from '~/common/api'

import { meSchema } from '../schemas/me.schema'

export const currentUserQueryOptions = queryOptions({
  queryKey: ['auth', 'me'],
  queryFn: ({ signal }) => {
    return api.get('/auth/me', { signal }).json(meSchema)
  },
  staleTime: 60_000,
})

export const useCurrentUser = () => {
  return useQuery(currentUserQueryOptions)
}
