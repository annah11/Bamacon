import { useRef } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { ExpandCard } from '@/components/ui/ExpandCard'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { values } from '@/data/company'
import { gsap, useGSAP } from '@/lib/gsap'
import { revealLines } from '@/lib/revealLines'

const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

export function Values() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const cleanups: Array<() => void> = []
      const heading = root.querySelector('[data-values-heading]')
      if (heading) cleanups.push(revealLines(heading))

      if (window.matchMedia(REDUCE_MOTION).matches) {
        return () => cleanups.forEach((cleanup) => cleanup())
      }

      gsap.utils.toArray<HTMLElement>('[data-value-card]').forEach((card, index) => {
        gsap.from(card, {
          y: 22,
          duration: 0.85,
          delay: index * 0.04,
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        })
      })

      return () => cleanups.forEach((cleanup) => cleanup())
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="core-values" aria-labelledby="core-values-heading" className="overflow-x-clip bg-ivory text-ink">
      <div className="container-luxe py-16 sm:py-20 md:py-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <SectionLabel index="03">Core values</SectionLabel>
            <h2
              id="core-values-heading"
              data-values-heading
              className="mt-5 max-w-[12em] font-display text-[clamp(2.15rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.03em] text-balance-pretty"
            >
              Where innovation, sustainability and community meet.
            </h2>
          </div>
          <div className="flex max-w-sm flex-col items-start gap-6">
            <p className="text-[0.98rem] leading-relaxed text-ink/65 sm:text-base">
              Five principles guide every site we break ground on — and every key we hand over.
            </p>
            <ButtonLink to="/about" variant="gold">
              Learn more about us
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-6 sm:mt-14 sm:grid-cols-[3fr_1fr] sm:gap-8 lg:gap-12">
          <div className="values-wave relative min-h-64 overflow-hidden sm:min-h-full">
            <img
              src="/images/projects/atlas.webp"
              alt="Bole Atlas, a Bamacon residential tower in Addis Ababa"
              className="absolute inset-0 size-full object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-3 pt-2">
            {values.map((value, index) => (
              <div key={value.title} data-value-card>
                <ExpandCard compact index={String(index + 1).padStart(2, '0')} title={value.title} description={value.description} />
              </div>
            ))}
          </div>
        </div>

        <svg className="absolute h-0 w-0" aria-hidden="true">
          <clipPath id="values-wave-clip" clipPathUnits="objectBoundingBox">
            <path d="M0.08,0.04 C0.18,0.01 0.3,0.06 0.42,0.03 C0.56,0 0.66,0.05 0.74,0.02 C0.84,0.08 0.78,0.18 0.9,0.26 C0.99,0.33 0.86,0.42 0.95,0.52 C1.02,0.62 0.86,0.7 0.94,0.8 C1,0.88 0.9,0.96 0.76,0.98 C0.58,1 0.4,0.95 0.24,0.98 C0.12,0.96 0.02,0.9 0.04,0.76 C0,0.62 0.08,0.5 0.03,0.36 C0,0.24 0.02,0.12 0.08,0.04 Z" />
          </clipPath>
        </svg>
      </div>
    </section>
  )
}
