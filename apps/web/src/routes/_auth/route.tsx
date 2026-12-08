import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  beforeLoad: ({ context }) => {
    const { user } = context

    if (user) {
      throw redirect({ to: '/app' })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex items-center justify-center gap-4 p-4">
      <div className="w-full max-w-sm space-y-4">
        <div className="flex items-center justify-center gap-2 text-xl font-semibold">
          <div className="bg-accent size-9" />
          SiftCloud
        </div>
        <Outlet />
      </div>

      <div className="flex-1"></div>
    </div>
  )
}
