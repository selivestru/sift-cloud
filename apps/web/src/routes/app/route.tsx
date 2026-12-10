import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

import { Header } from '~/modules/Header'
import { Sidebar } from '~/modules/Sidebar'

export const Route = createFileRoute('/app')({
  beforeLoad: ({ context }) => {
    const { user } = context

    if (!user) {
      throw redirect({ to: '/login' })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <div className="min-w-0 flex-1 overflow-y-auto">
        <Header />
        <main className="px-6 pt-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
