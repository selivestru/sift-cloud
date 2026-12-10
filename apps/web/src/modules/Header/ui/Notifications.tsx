import { Button } from '@heroui/react'

import { BellIcon } from '~/common/assets/BellIcon'

export const Notifications = () => {
  return (
    <Button isIconOnly aria-label="Notifications" type="button" variant="ghost">
      <BellIcon />
    </Button>
  )
}
