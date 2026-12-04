import { ReactLenis, useLenis, type LenisRef } from 'lenis/react'
import { useEffect, useRef, type PropsWithChildren } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update)

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return null
}

export function SmoothScroll({ children }: PropsWithChildren) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(update)
  }, [])

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: prefersReducedMotion ? 1 : 0.085, wheelMultiplier: 0.9 }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}
