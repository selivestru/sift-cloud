import { Button, FieldError, Label, TextField } from '@heroui/react'

import { EmailInput } from '~/common/ui/EmailInput'
import { ErrorAlert } from '~/common/ui/ErrorAlert'
import { PasswordInput } from '~/common/ui/PasswordInput'
import { Show } from '~/common/ui/Show'
import { SquareSpinner } from '~/common/ui/SquareSpinner'
import { getZodErrorMessage } from '~/common/utils/getZodErrorMessage'

import { useRegisterForm } from '../hooks/useRegisterForm'

export const RegisterForm = () => {
  const { form, submit, submitError } = useRegisterForm()

  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
    >
      <ErrorAlert title="Couldn’t sign up" message={submitError} />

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
            <PasswordInput autoComplete="new-password" placeholder="Create a password" />
            <FieldError>{getZodErrorMessage(field.state.meta.errors[0])}</FieldError>
          </TextField>
        )}
      </form.Field>
      <form.Field name="confirmPassword">
        {(field) => (
          <TextField
            name={field.name}
            validationBehavior="aria"
            value={field.state.value}
            onChange={field.handleChange}
            onBlur={field.handleBlur}
            isInvalid={field.state.meta.errors.length > 0}
          >
            <Label>Confirm password</Label>
            <PasswordInput autoComplete="new-password" placeholder="Confirm your password" />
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
                {isPending ? 'Signing up...' : 'Sign Up'}
              </>
            )}
          </Button>
        )}
      </form.Subscribe>
    </form>
  )
}
