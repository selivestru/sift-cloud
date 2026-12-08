import { Button } from '@heroui/react'

import { GithubIcon } from '~/common/assets/GithubIcon'

export const GithubAuth = () => {
  return (
    <Button fullWidth type="button" variant="tertiary">
      <GithubIcon />
      Continue with GitHub
    </Button>
  )
}
