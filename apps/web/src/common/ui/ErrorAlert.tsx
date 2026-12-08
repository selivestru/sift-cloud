import { Alert } from '@heroui/react'

import { Show } from './Show'

type ErrorAlertProps = {
  title: string
  message: string | null
}

export const ErrorAlert = ({ title, message }: ErrorAlertProps) => {
  return (
    <Show when={message}>
      {(message) => (
        <Alert role="alert" status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{title}</Alert.Title>
            <Alert.Description>{message}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}
    </Show>
  )
}
