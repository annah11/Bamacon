import clsx from 'clsx'
import { useState } from 'react'

interface ExpandCardProps {
  index: string
  title: string
  kicker?: string
  description: string
  className?: string
  compact?: boolean
}

export function ExpandCard({ index, title, kicker, description, className, compact = false }: ExpandCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((current) => !current)}
      className={clsx(
        'group relative w-full text-left text-ink transition-colors duration-300',
        compact ? 'rounded-2xl px-4 pt-5 pb-3.5' : 'rounded-[1.6rem] px-6 pt-8 pb-6',
        open ? 'bg-gold' : 'bg-white shadow-[0_10px_28px_rgb(11_12_30/0.06)] hover:bg-gold hover:shadow-none',
        className,
      )}
    >
      <span
        className={clsx(
          'absolute grid place-items-center rounded-full font-semibold ring-ivory transition-colors duration-300',
          compact ? '-top-2 left-3 size-6 text-[0.58rem] ring-2' : '-top-3.5 left-6 size-9 text-[0.68rem] ring-4',
          open ? 'bg-ink text-gold' : 'bg-gold text-ink group-hover:bg-ink group-hover:text-gold',
        )}
      >
        {index}
      </span>
      {kicker && <p className="text-[0.62rem] font-semibold tracking-[0.16em] text-ink/55 uppercase">{kicker}</p>}
      <h3 className={clsx('font-sans leading-tight font-semibold', compact ? 'text-[0.95rem]' : 'text-xl', kicker && 'mt-1')}>{title}</h3>
      <div className={clsx('grid transition-[grid-template-rows] duration-300 ease-out', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="overflow-hidden">
          <p className={clsx('leading-relaxed text-ink/80', compact ? 'pt-2 text-[0.8rem]' : 'pt-3 text-sm')}>{description}</p>
        </div>
      </div>
      <span className="mt-2 block text-[0.62rem] font-semibold tracking-[0.14em] text-ink/50 uppercase">{open ? 'Hide' : 'Read'}</span>
    </button>
  )
}
