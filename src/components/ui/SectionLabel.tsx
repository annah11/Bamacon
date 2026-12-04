import clsx from 'clsx'
import type { ReactNode } from 'react'

interface SectionLabelProps {
  children: ReactNode
  index?: string
  className?: string
}

export function SectionLabel({ children, index, className }: SectionLabelProps) {
  return (
    <p className={clsx('eyebrow flex items-center gap-3', className)}>
      <span className="size-1.5 rounded-full bg-gold" />
      {index && <span className="opacity-50">({index})</span>}
      <span>{children}</span>
    </p>
  )
}
