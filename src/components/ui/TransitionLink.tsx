import type { ComponentProps, MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { usePageTransition } from '@/hooks/usePageTransition'

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, 'to'> & { to: string }

const isModifiedClick = (event: MouseEvent) =>
  event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

export function TransitionLink({ to, onClick, ...props }: TransitionLinkProps) {
  const { navigateTo } = usePageTransition()

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || isModifiedClick(event)) return
    event.preventDefault()
    navigateTo(to)
  }

  return <Link to={to} onClick={handleClick} {...props} />
}
