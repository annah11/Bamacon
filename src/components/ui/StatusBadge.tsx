import clsx from 'clsx'
import type { ProjectStatus } from '@/data/projects'

interface StatusBadgeProps {
  status: ProjectStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const isCompleted = status === 'Completed'

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.68rem] font-semibold tracking-[0.14em] uppercase backdrop-blur-md',
        isCompleted ? 'bg-gold text-ink' : 'bg-ivory/15 text-ivory',
        className,
      )}
    >
      <span className={clsx('size-1.5 rounded-full', isCompleted ? 'bg-ink' : 'animate-pulse bg-gold')} />
      {status}
    </span>
  )
}
