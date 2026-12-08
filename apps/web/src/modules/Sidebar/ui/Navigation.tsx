import { Link, useRouterState } from '@tanstack/react-router'
import { cn } from 'cn'

import { FolderIcon } from '~/common/assets/FolderIcon'
import { HelpIcon } from '~/common/assets/HelpIcon'
import { HomeIcon } from '~/common/assets/HomeIcon'
import { RecentIcon } from '~/common/assets/RecentIcon'
import { SettingsIcon } from '~/common/assets/SettingsIcon'
import { ShareIcon } from '~/common/assets/ShareIcon'
import { StarIcon } from '~/common/assets/StarIcon'
import { StorageIcon } from '~/common/assets/StorageIcon'
import { TrashIcon } from '~/common/assets/TrashIcon'

const groups = [
  [
    { label: 'Home', Icon: HomeIcon, pathname: '/app', disabled: false },
    { label: 'My Files', Icon: FolderIcon, pathname: '/app/files', disabled: false },
    { label: 'Recent', Icon: RecentIcon, pathname: '/app', disabled: true },
    { label: 'Starred', Icon: StarIcon, pathname: '/app', disabled: true },
    { label: 'Shared', Icon: ShareIcon, pathname: '/app', disabled: true },
    { label: 'Trash', Icon: TrashIcon, pathname: '/app', disabled: true },
  ],
  [
    { label: 'Storage', Icon: StorageIcon, pathname: '/app', disabled: true },
    { label: 'Settings', Icon: SettingsIcon, pathname: '/app', disabled: true },
    { label: 'Help & Support', Icon: HelpIcon, pathname: '/app', disabled: true },
  ],
] as const

export const Navigation = () => {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const activeItem = groups
    .flat()
    .find((item) => !item.disabled && item.pathname === pathname.replace(/\/$/, ''))

  return (
    <nav aria-label="Main navigation" className="space-y-4">
      {groups.map((group, index) => (
        <ul
          key={group[0].label}
          className={cn('space-y-1', index > 0 && 'border-border border-t pt-4')}
        >
          {group.map((item) => {
            const { label, Icon, pathname: destination, disabled } = item
            const active = item === activeItem

            return (
              <li key={label}>
                <Link
                  to={destination}
                  disabled={disabled}
                  activeOptions={{ exact: true }}
                  activeProps={{ 'aria-current': active ? 'page' : undefined }}
                  className={cn(
                    'focus-visible:outline-focus flex h-10 items-center justify-center gap-4 px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:justify-start',
                    active && 'bg-accent/15 text-accent',
                    !active && !disabled && 'text-foreground hover:bg-default',
                    disabled && 'text-muted cursor-not-allowed opacity-60',
                  )}
                >
                  <Icon className="shrink-0" />
                  <span className="sr-only sm:not-sr-only">{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      ))}
    </nav>
  )
}
