import { useRef } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { ceo } from '@/data/company'
import { gsap, useGSAP } from '@/lib/gsap'

interface CeoMessageProps {
  index?: string
  showLink?: boolean
}

const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

export function CeoMessage({ index, showLink = false }: CeoMessageProps) {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || window.matchMedia(REDUCE_MOTION).matches) return

      gsap.from('[data-ceo-portrait]', {
        y: 24,
        duration: 1,
        scrollTrigger: { trigger: root, start: 'top 80%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="ceo-message" aria-labelledby="ceo-message-heading" className="relative isolate overflow-hidden text-ivory">
      <img src="/images/addis-night.webp" alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-ink/60" aria-hidden="true" />
      <div className="absolute inset-0 bg-linear-to-b from-ink/25 via-ink/45 to-ink/80" aria-hidden="true" />

      <div className="relative container-luxe flex flex-col items-center px-0 py-16 text-center sm:py-20 md:py-28">
        {index && <p className="eyebrow text-ivory/75">({index}) A message from our CEO</p>}

        <h2
          id="ceo-message-heading"
          className="mt-6 max-w-[18em] font-sans text-[clamp(1.55rem,4.2vw,2.75rem)] leading-snug font-semibold tracking-[-0.02em] text-balance-pretty"
        >
          “{ceo.quote}”
        </h2>

        <figure data-ceo-portrait className="mt-8 w-[min(68vw,15rem)] sm:mt-10 sm:w-60">
          <div className="overflow-hidden rounded-2xl bg-navy shadow-[0_18px_50px_rgb(0_0_0/0.35)]">
            <img
              src={ceo.portrait}
              alt={`${ceo.name}, ${ceo.role}`}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-5">
            <p className="font-sans text-lg font-semibold sm:text-xl">{ceo.name}</p>
            <p className="mt-1 text-sm text-ivory/80">{ceo.role}</p>
          </figcaption>
        </figure>

        <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-ivory/90 sm:text-base">
          {ceo.message.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        {showLink && (
          <div className="mt-8">
            <ButtonLink to="/about" variant="outline-light">
              About Bamacon
            </ButtonLink>
          </div>
        )}
      </div>
    </section>
  )
}
