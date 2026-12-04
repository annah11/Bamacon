import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

export function SkylineReveal() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add({ isDesktop: '(min-width: 768px)', isMobile: '(max-width: 767px)' }, (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean }
        gsap
          .timeline({
            scrollTrigger: { trigger: rootRef.current, start: 'top top', end: '+=180%', pin: true, scrub: 1 },
          })
          .fromTo(
            '[data-skyline-frame]',
            { clipPath: isDesktop ? 'inset(24% 32% 24% 32% round 28px)' : 'inset(28% 12% 28% 12% round 20px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut' },
          )
          .fromTo('[data-skyline-video]', { scale: 1.35 }, { scale: 1, ease: 'power2.inOut' }, 0)
          .to('[data-skyline-left]', { xPercent: isDesktop ? -38 : -8, ease: 'power2.inOut' }, 0)
          .to('[data-skyline-right]', { xPercent: isDesktop ? 38 : 8, ease: 'power2.inOut' }, 0)
          .to('[data-skyline-title]', { opacity: 0, duration: 0.3 }, 0.75)
          .from('[data-skyline-caption]', { opacity: 0, y: 40, duration: 0.35 }, 0.8)
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} className="relative h-svh overflow-hidden bg-ink text-ivory">
      <div data-skyline-frame className="absolute inset-0 overflow-hidden">
        <video
          data-skyline-video
          className="size-full object-cover"
          src="/videos/tower.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-ink/35" />
      </div>

      <h2
        data-skyline-title
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center font-display text-[clamp(3.5rem,11vw,12rem)] leading-[0.88]"
      >
        <span data-skyline-left className="block">
          Shaping
        </span>
        <span data-skyline-right className="block italic text-gold">
          the skyline
        </span>
      </h2>

      <div data-skyline-caption className="absolute inset-x-0 bottom-0 pb-12 md:pb-16">
        <div className="container-luxe grid gap-8 md:grid-cols-12 md:items-end">
          <p className="font-display text-[clamp(2.4rem,5vw,5rem)] leading-[0.95] md:col-span-7">
            Built in Addis Ababa, <em className="text-gold">for</em> Addis Ababa.
          </p>
          <p className="max-w-md text-sm/relaxed text-ivory/80 md:col-span-4 md:col-start-9">
            Every Bamacon address is strategically located, thoughtfully designed and built with cutting-edge technology — ensuring comfort, lasting value and strong returns on investment.
          </p>
        </div>
      </div>
    </section>
  )
}
