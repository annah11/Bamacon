import clsx from 'clsx'
import { Counter } from '@/components/ui/Counter'
import { Reveal } from '@/components/ui/Reveal'
import { stats } from '@/data/company'

interface StatsProps {
  tone?: 'light' | 'dark'
}

export function Stats({ tone = 'light' }: StatsProps) {
  const isDark = tone === 'dark'

  return (
    <section className={clsx(isDark ? 'bg-ink text-ivory' : 'bg-ivory text-ink', 'pb-28 md:pb-40', isDark && 'pt-28 md:pt-40')}>
      <Reveal stagger={0.1} className="container-luxe grid grid-cols-2 gap-y-14 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className={clsx('border-l pr-4 pl-5 md:pl-8', isDark ? 'border-ivory/15' : 'border-ink/15')}>
            <Counter value={stat.value} suffix={stat.suffix} className="block font-display text-[clamp(3.2rem,7vw,7.5rem)] leading-none" />
            <p className={clsx('mt-4 max-w-[12rem] text-sm', isDark ? 'text-ivory/60' : 'text-ink/60')}>{stat.label}</p>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
