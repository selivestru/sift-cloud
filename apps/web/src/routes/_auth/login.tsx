import { createFileRoute, Link } from '@tanstack/react-router'

import { AuthAlternative, LoginForm } from '~/modules/Auth'

export const Route = createFileRoute('/_auth/login')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <AuthAlternative />
      <LoginForm />
      <p className="text-muted text-center text-sm">
        Don't have an account?{' '}
        <Link to="/register" className="text-accent font-medium hover:underline">
          Sign up
        </Link>
      </p>
    </>
  )
}
