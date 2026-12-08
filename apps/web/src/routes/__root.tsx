import type { QueryClient } from '@tanstack/react-query'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'

import { currentUserQueryOptions } from '~/modules/Auth'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  beforeLoad: async ({ context }) => {
    try {
      const user = await context.queryClient.query(currentUserQueryOptions)
      return { user }
    } catch {
      return { user: null }
    }
  },
  pendingComponent: () => <div>Loading</div>,
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <Outlet />
    </>
  )
}
