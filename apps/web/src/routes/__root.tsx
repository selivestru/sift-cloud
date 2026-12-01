<<<<<<< HEAD
import { Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
=======
import type { QueryClient } from '@tanstack/react-query'
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
>>>>>>> f8ddb6c (wip: add login form)
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <div>Hello "__root"!</div>
      <Outlet />
    </>
  )
}
