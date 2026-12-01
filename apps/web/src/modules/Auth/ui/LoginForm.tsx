import { Button } from '@heroui/react'

import { useLoginForm } from '../hooks/useLoginForm'

export const LoginForm = () => {
  const { form, mutation } = useLoginForm()

  return (
    <form
      noValidate
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        void form.handleSubmit()
      }}
    >
      {/* <form.AppField name="email">
        {(field) => (
          <field.TextField label="Email" type="email" autoComplete="username" isRequired />
        )}
      </form.AppField>
      <form.AppField name="password">
        {(field) => (
          <field.TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            isRequired
          />
        )}
      </form.AppField> */}

      {/* {mutation.isError && <p role="alert">{loginErrorMessage(mutation.error)}</p>} */}

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button type="submit" isPending={isSubmitting} isDisabled={isSubmitting}>
            Sign in
          </Button>
        )}
      </form.Subscribe>
    </form>
  )
}
