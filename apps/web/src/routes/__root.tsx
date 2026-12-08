import { Button } from '@heroui/react'
import type { QueryClient } from '@tanstack/react-query'
import { Outlet, createRootRouteWithContext, useRouter } from '@tanstack/react-router'

import { getApiErrorMessage } from '~/common/api'
import { ErrorAlert } from '~/common/ui/ErrorAlert'
import type { User } from '~/modules/Auth'
import { currentUserQueryOptions } from '~/modules/Auth'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
  user: User | null
}>()({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.query(currentUserQueryOptions)
    return { user }
  },
  pendingComponent: () => <div>Loading</div>,
  errorComponent: RootErrorComponent,
  component: RootComponent,
})

function RootErrorComponent({ error }: { error: unknown }) {
  const router = useRouter()

  return (
    <div className="mx-auto max-w-sm space-y-4 p-4">
      <ErrorAlert title="Couldn’t load this page" message={getApiErrorMessage(error)} />
      <Button
        variant="secondary"
        onPress={() => {
          void router.invalidate()
        }}
      >
        Try Again
      </Button>
    </div>
  )
}

function RootComponent() {
  return (
    <>
      <Outlet />
    </>
  )
}
