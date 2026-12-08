import { Button } from '@heroui/react'

import { GoogleIcon } from '~/common/assets/GoogleIcon'

export const GoogleAuth = () => {
  return (
    <Button fullWidth type="button" variant="tertiary">
      <GoogleIcon />
      Continue with Google
    </Button>
  )
}
