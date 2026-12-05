import { Button } from '@heroui/react'

import { GoogleIcon } from '~/common/assets/GoogleIcon'

export const GoogleAuth = () => {
  return (
    <Button fullWidth type="button" variant="outline">
      <GoogleIcon />
      Continue with Google
    </Button>
  )
}
