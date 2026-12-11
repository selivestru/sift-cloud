import { Button } from '@heroui/react'
import type { QueryClient } from '@tanstack/react-query'
import { Outlet, createRootRouteWithContext, useRouter } from '@tanstack/react-router'

import { getApiErrorMessage } from '~/common/api'
import { ErrorAlert } from '~/common/ui/ErrorAlert'
import { SquareSpinner } from '~/common/ui/SquareSpinner'
import type { User } from '~/modules/Auth'
import { currentUserQueryOptions } from '~/modules/Auth'

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
  user: User | null
}>()({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.query(currentUserQueryOptions)
    return { user: user?.data ?? null }
  },
  pendingComponent: RootPendingComponent,
  errorComponent: RootErrorComponent,
  component: RootComponent,
})

function RootPendingComponent() {
  return (
    <div role="status" className="grid min-h-dvh place-items-center">
      <SquareSpinner aria-hidden="true" size={44} />
      <span className="sr-only">Loading...</span>
    </div>
  )
}

function RootErrorComponent({ error }: { error: unknown }) {
  const router = useRouter()

  return (
    <div role="status" className="grid min-h-dvh place-items-center">
      <div className="mx-auto max-w-sm space-y-4 p-4">
        <ErrorAlert title="Couldn’t load this page" message={getApiErrorMessage(error)} />
        <Button
          fullWidth
          variant="secondary"
          onPress={() => {
            void router.invalidate()
          }}
        >
          Try Again
        </Button>
      </div>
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
