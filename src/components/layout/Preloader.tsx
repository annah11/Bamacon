import { useLenis } from 'lenis/react'
import { useEffect, useRef, useState } from 'react'
import { usePageTransition } from '@/hooks/usePageTransition'
import { gsap, useGSAP } from '@/lib/gsap'

export function Preloader() {
  const { completeIntro } = usePageTransition()
  const lenis = useLenis()
  const rootRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    if (isDone) lenis?.start()
    else lenis?.stop()
  }, [lenis, isDone])

  useGSAP(
    () => {
      const progress = { value: 0 }
      gsap
        .timeline({ onComplete: () => setIsDone(true) })
        .from('[data-preloader-logo]', { yPercent: 110, duration: 1.2 })
        .from('[data-preloader-meta]', { opacity: 0, y: 12, duration: 0.8, stagger: 0.1 }, 0.2)
        .to(
          progress,
          {
            value: 100,
            duration: 2.4,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) counterRef.current.textContent = String(Math.round(progress.value)).padStart(3, '0')
            },
          },
          0,
        )
        .to('[data-preloader-bar]', { scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, 0)
        .to('[data-preloader-logo], [data-preloader-meta]', { yPercent: -110, opacity: 0, duration: 0.7, ease: 'expo.in', stagger: 0.04 })
        .add(completeIntro, '-=0.1')
        .to(rootRef.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.2, ease: 'expo.inOut' }, '<')
    },
    { scope: rootRef },
  )

  if (isDone) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-gutter text-ivory"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="flex justify-between">
        <p data-preloader-meta className="eyebrow text-ivory/60">
          Addis Ababa, Ethiopia
        </p>
        <p data-preloader-meta className="eyebrow text-ivory/60">
          Est. 20+ years
        </p>
      </div>

      <div className="flex justify-center overflow-hidden">
        <img data-preloader-logo src="/images/logo-light.png" alt="Bamacon Real Estate" className="w-[min(70vw,420px)]" />
      </div>

      <div>
        <div className="flex items-end justify-between">
          <p data-preloader-meta className="eyebrow max-w-[14rem] text-ivory/60">
            Building your dream home
          </p>
          <span ref={counterRef} className="font-display text-7xl leading-none tabular-nums md:text-9xl">
            000
          </span>
        </div>
        <div className="mt-6 h-px bg-ivory/15">
          <div data-preloader-bar className="h-full origin-left bg-gold" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>
    </div>
  )
}
