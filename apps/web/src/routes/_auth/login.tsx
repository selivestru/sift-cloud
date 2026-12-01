import { createFileRoute } from '@tanstack/react-router'

import { LoginForm } from '~/modules/Auth'

export const Route = createFileRoute('/_auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  return <LoginForm />
}
