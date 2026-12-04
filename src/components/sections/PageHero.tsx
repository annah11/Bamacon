import { useRef, type ReactNode } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { usePageTransition } from '@/hooks/usePageTransition'
import { gsap, useGSAP } from '@/lib/gsap'

interface PageHeroProps {
  label: string
  lines: ReactNode[]
  description?: string
  image?: string
  aside?: ReactNode
}

export function PageHero({ label, lines, description, image, aside }: PageHeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const { isReady } = usePageTransition()

  useGSAP(
    () => {
      if (!image) return
      gsap.to('[data-page-hero-image]', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: rootRef },
  )

  useGSAP(
    () => {
      if (!isReady) return
      const timeline = gsap.timeline()
      if (image) timeline.from('[data-page-hero-image]', { scale: 1.3, duration: 2.2 })
      timeline
        .from('[data-page-hero-line]', { yPercent: 115, duration: 1.5, stagger: 0.1 }, 0.1)
        .from('[data-page-hero-fade]', { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.5)
    },
    { dependencies: [isReady], scope: rootRef, revertOnUpdate: true },
  )

  return (
    <section ref={rootRef} className="relative flex min-h-[85svh] items-end overflow-hidden bg-ink pt-40 pb-14 text-ivory md:min-h-svh md:pb-16">
      {image && (
        <div className="absolute inset-0">
          <img data-page-hero-image src={image} alt="" className="size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-b from-ink/80 via-ink/35 to-ink/90" />
        </div>
      )}

      <div className="container-luxe relative">
        <div data-page-hero-fade>
          <SectionLabel className="text-ivory/75">{label}</SectionLabel>
        </div>
        <h1 className="mt-6 font-display text-[clamp(3.4rem,10vw,11rem)] leading-[0.88] tracking-[-0.02em]">
          {lines.map((line, index) => (
            <span key={index} className="block overflow-hidden pb-[0.05em]">
              <span data-page-hero-line className="block">
                {line}
              </span>
            </span>
          ))}
        </h1>
        {(description || aside) && (
          <div className="mt-10 grid gap-8 border-t border-ivory/15 pt-6 md:grid-cols-12 md:items-end">
            {description && (
              <p data-page-hero-fade className="max-w-lg text-ivory/75 md:col-span-6">
                {description}
              </p>
            )}
            {aside && (
              <div data-page-hero-fade className="md:col-span-5 md:col-start-8 md:justify-self-end">
                {aside}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
