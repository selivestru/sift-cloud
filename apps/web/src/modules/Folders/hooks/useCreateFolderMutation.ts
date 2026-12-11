import { type CreateFolder } from '@sift-cloud/shared'
import { useMutation } from '@tanstack/react-query'

import { api } from '~/common/api'

export const useCreateFolderMutation = () => {
  return useMutation({
    mutationKey: ['create-folder'],
    networkMode: 'always',
    mutationFn: async (body: CreateFolder) => {
      const response = await api.post('/folders', { json: body }).json()
      return response
    },
  })
}
