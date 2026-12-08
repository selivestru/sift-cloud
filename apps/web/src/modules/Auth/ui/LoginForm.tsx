import { Button, FieldError, Label, TextField } from '@heroui/react'

import { EmailInput } from '~/common/ui/EmailInput'
import { ErrorAlert } from '~/common/ui/ErrorAlert'
import { PasswordInput } from '~/common/ui/PasswordInput'
import { Show } from '~/common/ui/Show'
import { SquareSpinner } from '~/common/ui/SquareSpinner'
import { getZodErrorMessage } from '~/common/utils/getZodErrorMessage'

import { useLoginForm } from '../hooks/useLoginForm'

export const LoginForm = () => {
  const { form, submit, submitError } = useLoginForm()

  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
    >
      <ErrorAlert title="Couldn’t sign in" message={submitError} />

      <form.Field name="email">
        {(field) => (
          <TextField
            name={field.name}
            validationBehavior="aria"
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            isInvalid={field.state.meta.errors.length > 0}
          >
            <Label>Email</Label>
            <EmailInput autoComplete="email" placeholder="Enter your email" />
            <FieldError>{getZodErrorMessage(field.state.meta.errors[0])}</FieldError>
          </TextField>
        )}
      </form.Field>
      <form.Field name="password">
        {(field) => (
          <TextField
            name={field.name}
            validationBehavior="aria"
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            isInvalid={field.state.meta.errors.length > 0}
          >
            <Label>Password</Label>
            <PasswordInput autoComplete="current-password" placeholder="Enter your password" />
            <FieldError>{getZodErrorMessage(field.state.meta.errors[0])}</FieldError>
          </TextField>
        )}
      </form.Field>

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button fullWidth type="submit" isPending={isSubmitting} isDisabled={isSubmitting}>
            {({ isPending }) => (
              <>
                <Show when={isPending}>
                  <SquareSpinner color="white" />
                </Show>
                {isPending ? 'Signing in...' : 'Sign In'}
              </>
            )}
          </Button>
        )}
      </form.Subscribe>
    </form>
  )
}
