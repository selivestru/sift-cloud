import { Button, InputGroup } from '@heroui/react'
import { useState, type ComponentProps } from 'react'
import { Eye, EyeSlash, Key5 } from 'reicon-react'

type PasswordInputProps = Omit<ComponentProps<typeof InputGroup.Input>, 'type'>

export const PasswordInput = (props: PasswordInputProps) => {
  const [isVisible, setIsVisible] = useState(false)

  const VisibleIcon = isVisible ? Eye : EyeSlash

  return (
    <InputGroup>
      <InputGroup.Prefix>
        <Key5 className="size-4" />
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
