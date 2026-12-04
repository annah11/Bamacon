import clsx from 'clsx'
import { useRef } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

export interface MarqueeCard {
  label: string
  caption?: string
  href?: string
}

interface MarqueeProps {
  items: Array<string | MarqueeCard>
  className?: string
  duration?: number
  variant?: 'text' | 'cards'
}

const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

function asCard(item: string | MarqueeCard): MarqueeCard {
  return typeof item === 'string' ? { label: item } : item
}

export function Marquee({ items, className, duration = 38, variant = 'text' }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const loopRef = useRef<gsap.core.Tween | null>(null)

  useGSAP(
    () => {
      if (window.matchMedia(REDUCE_MOTION).matches) return

      const loop = gsap.to('[data-marquee-track]', { xPercent: -50, ease: 'none', duration, repeat: -1 })
      loopRef.current = loop
      const settle = gsap
        .delayedCall(0.2, () => {
          gsap.to(loop, { timeScale: 1, duration: 1.2, ease: 'power2.out', overwrite: true })
        })
        .pause()

      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5)
          gsap.to(loop, { timeScale: boost, duration: 0.25, overwrite: true })
          settle.restart(true)
        },
      })
    },
    { scope: ref, dependencies: [duration] },
  )

  const sequence = [...items, ...items]
  const cards = variant === 'cards'

  return (
    <div
      ref={ref}
      className={clsx('overflow-hidden', !cards && 'whitespace-nowrap', className)}
      onMouseEnter={() => loopRef.current?.pause()}
      onMouseLeave={() => loopRef.current?.resume()}
    >
      <div data-marquee-track className={clsx('flex w-max', cards ? 'items-stretch gap-3 px-3 sm:gap-4' : '')}>
        {sequence.map((item, index) => {
          const hidden = index >= items.length
          if (!cards) {
            const label = typeof item === 'string' ? item : item.label
            return (
              <span key={`${label}-${index}`} aria-hidden={hidden} className="flex items-center">
                <span className="px-[0.35em]">{label}</span>
                <span className="text-[0.4em] text-gold">✦</span>
              </span>
            )
          }

          const card = asCard(item)
          const face = (
            <span className="flex h-[5.5rem] w-[min(68vw,15.5rem)] flex-col items-center justify-center rounded-2xl border border-gold bg-white px-5 text-center transition-colors duration-300 group-hover:bg-gold sm:h-28 sm:w-64">
              <span className="font-display text-[1.55rem] leading-none text-ink sm:text-[1.85rem]">{card.label}</span>
              {card.caption && (
                <span className="mt-2 text-[0.68rem] font-semibold tracking-[0.16em] text-ink/45 uppercase">{card.caption}</span>
              )}
            </span>
          )

          if (!card.href || hidden) {
            return (
              <span key={`${card.label}-${index}`} aria-hidden={hidden} className="shrink-0">
                {face}
              </span>
            )
          }

          return (
            <TransitionLink key={`${card.label}-${index}`} to={card.href} className="group shrink-0">
              {face}
            </TransitionLink>
          )
        })}
      </div>
    </div>
  )
}
