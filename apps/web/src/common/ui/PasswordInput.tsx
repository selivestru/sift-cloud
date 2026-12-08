import { Button, InputGroup } from '@heroui/react'
import { useState, type ComponentProps } from 'react'

import { EyeClosedIcon } from '~/common/assets/EyeClosedIcon'
import { EyeIcon } from '~/common/assets/EyeIcon'
import { LockIcon } from '~/common/assets/LockIcon'

type PasswordInputProps = Omit<ComponentProps<typeof InputGroup.Input>, 'type'>

export const PasswordInput = (props: PasswordInputProps) => {
  const [isVisible, setIsVisible] = useState(false)

  const VisibleIcon = isVisible ? EyeIcon : EyeClosedIcon

  return (
    <InputGroup>
      <InputGroup.Prefix>
        <LockIcon className="size-4" />
      </InputGroup.Prefix>
      <InputGroup.Input type={isVisible ? 'text' : 'password'} {...props} />
      <InputGroup.Suffix className="pe-0.5">
        <Button
          isIconOnly
          type="button"
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          aria-pressed={isVisible}
          size="sm"
          variant="ghost"
          onPress={() => setIsVisible((prev) => !prev)}
        >
          <VisibleIcon className="size-4" />
        </Button>
      </InputGroup.Suffix>
    </InputGroup>
  )
}
