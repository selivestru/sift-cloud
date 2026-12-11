import { InputGroup } from '@heroui/react'
import type { ComponentProps } from 'react'

import { MailIcon } from '~/common/assets/MailIcon'

type EmailInputProps = Omit<ComponentProps<typeof InputGroup.Input>, 'type'>

export const EmailInput = (props: EmailInputProps) => {
  return (
    <InputGroup>
      <InputGroup.Prefix>
        <MailIcon className="size-4" />
      </InputGroup.Prefix>
      <InputGroup.Input {...props} type="email" />
    </InputGroup>
  )
}
