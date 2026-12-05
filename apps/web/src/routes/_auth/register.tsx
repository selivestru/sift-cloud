import { createFileRoute, Link } from '@tanstack/react-router'

import { AuthAlternative, RegisterForm } from '~/modules/Auth'

export const Route = createFileRoute('/_auth/register')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <AuthAlternative />
      <RegisterForm />
      <p className="text-muted text-center text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-accent font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </>
  )
}
