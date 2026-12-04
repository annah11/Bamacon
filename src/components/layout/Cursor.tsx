import { useRef } from 'react'
import { gsap, isFinePointer, useGSAP } from '@/lib/gsap'

const REST_SCALE = 0.12
const INTERACTIVE_SCALE = 0.32

export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const cursor = rootRef.current
    const label = labelRef.current
    if (!cursor || !label || !isFinePointer()) return

    gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: REST_SCALE, autoAlpha: 0 })
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.55, ease: 'power3' })
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.55, ease: 'power3' })

    const handleMove = (event: PointerEvent) => {
      gsap.to(cursor, { autoAlpha: 1, duration: 0.3, overwrite: 'auto' })
      xTo(event.clientX)
      yTo(event.clientY)
    }

    const handleOver = (event: PointerEvent) => {
      const target = event.target as Element
      const labelled = target.closest<HTMLElement>('[data-cursor]')
      const interactive = target.closest('a, button, input, textarea, select, [role="tab"]')
      label.textContent = labelled?.dataset.cursor ?? ''
      const scale = labelled ? 1 : interactive ? INTERACTIVE_SCALE : REST_SCALE
      gsap.to(cursor, { scale, duration: 0.6, ease: 'expo.out' })
      gsap.to(label, { opacity: labelled ? 1 : 0, duration: 0.3 })
    }

    const handleLeave = () => gsap.to(cursor, { autoAlpha: 0, duration: 0.3 })

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerover', handleOver)
    document.documentElement.addEventListener('pointerleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerover', handleOver)
      document.documentElement.removeEventListener('pointerleave', handleLeave)
    }
  })

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none invisible fixed top-0 left-0 z-[95] hidden size-24 place-items-center rounded-full bg-gold text-ink [@media(pointer:fine)]:grid"
    >
      <span ref={labelRef} className="eyebrow text-[0.65rem] opacity-0" />
    </div>
  )
}
