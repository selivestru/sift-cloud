import { Separator } from '@heroui/react'

import { GithubAuth } from './GithubAuth'
import { GoogleAuth } from './GoogleAuth'

export const AuthAlternative = () => {
  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <GoogleAuth />
        <GithubAuth />
      </div>
      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-muted text-sm">OR</span>
        <Separator className="flex-1" />
      </div>
    </div>
  )
}
