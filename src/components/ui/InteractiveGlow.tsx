import clsx from 'clsx'
import type { ReactNode } from 'react'
import { usePointerGlow } from '@/hooks/usePointerGlow'

interface InteractiveGlowProps {
  children: ReactNode
  className?: string
  /** `field` washes a whole section. `card` stays clipped inside a card. */
  tone?: 'field' | 'card'
}

export function InteractiveGlow({ children, className, tone = 'field' }: InteractiveGlowProps) {
  const ref = usePointerGlow<HTMLDivElement>()

  return (
    <div ref={ref} className={clsx('pointer-glow', tone === 'card' && 'pointer-glow--card', className)}>
      <span className="pointer-glow__light" aria-hidden="true" />
      <div className="pointer-glow__body">{children}</div>
    </div>
  )
}
