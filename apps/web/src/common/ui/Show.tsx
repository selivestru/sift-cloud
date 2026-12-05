import type { ReactNode } from 'react'

type ShowProps<T> = {
  when: T
  children: ReactNode | ((value: Exclude<T, false | null | undefined>) => ReactNode)
}

const isPresent = <T,>(value: T): value is Exclude<T, false | null | undefined> =>
  value !== false && value !== null && value !== undefined

export const Show = <T,>({ when, children }: ShowProps<T>) => {
  if (!isPresent(when)) {
    return null
  }

  return typeof children === 'function' ? children(when) : children
}
