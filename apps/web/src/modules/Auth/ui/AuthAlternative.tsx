import { Separator } from '@heroui/react'

import { GoogleAuth } from './GoogleAuth'

export const AuthAlternative = () => (
  <div className="space-y-3">
    <div className="space-y-2">
      <GoogleAuth />
    </div>
    <div className="flex items-center gap-3">
      <Separator isDecorative className="flex-1" />
      <span className="text-muted text-sm">OR</span>
      <Separator isDecorative className="flex-1" />
    </div>
  </div>
)
