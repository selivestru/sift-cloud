import { AccountDropdown } from './AccountDropdown'
import { Notifications } from './Notifications'
import { Search } from './Search'

export const Header = () => {
  return (
    <header className="bg-surface border-b-border sticky top-0 z-10 flex min-h-16 items-center gap-2 border-b px-2 sm:gap-4 sm:px-6">
      <Search />
      <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-3">
        <Notifications />
        <AccountDropdown />
      </div>
    </header>
  )
}
