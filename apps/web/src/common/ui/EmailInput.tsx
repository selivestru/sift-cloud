import { InputGroup } from '@heroui/react'
import type { ComponentProps } from 'react'
import { Envelope } from 'reicon-react'

type EmailInputProps = Omit<ComponentProps<typeof InputGroup.Input>, 'type'>

export const EmailInput = (props: EmailInputProps) => (
  <InputGroup>
    <InputGroup.Prefix>
      <Envelope className="size-4" />
    </InputGroup.Prefix>
    <InputGroup.Input {...props} type="email" />
  </InputGroup>
)
