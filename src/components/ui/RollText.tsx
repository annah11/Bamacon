import clsx from 'clsx'

interface RollTextProps {
  children: string
  className?: string
}

export function RollText({ children, className }: RollTextProps) {
  return (
    <span className={clsx('relative block overflow-hidden', className)}>
      <span className="block transition-transform duration-700 ease-out-expo group-hover:-translate-y-full">{children}</span>
      <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-700 ease-out-expo group-hover:translate-y-0">
        {children}
      </span>
    </span>
  )
}
