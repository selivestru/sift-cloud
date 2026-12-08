import { LogoIcon } from '~/common/assets/LogoIcon'

import { Navigation } from './Navigation'
import { NewDropdown } from './NewDropdown'
import { StorageUsage } from './StorageUsage'

export const Sidebar = () => {
  return (
    <aside className="border-border bg-surface flex w-62.5 shrink-0 flex-col overflow-y-auto border-r px-2 py-6 sm:w-64 sm:px-4">
      <div className="flex h-8 shrink-0 items-center justify-center gap-2 px-2 sm:justify-start">
        <LogoIcon className="text-accent size-8 shrink-0" />
        <span className="sr-only text-xl font-bold sm:not-sr-only">SiftCloud</span>
      </div>

      <NewDropdown />

      <div className="mt-6 shrink-0">
        <Navigation />
      </div>

      <StorageUsage />
    </aside>
  )
}
