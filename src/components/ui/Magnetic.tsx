import clsx from 'clsx'
import { useRef, type ReactNode } from 'react'
import { gsap, isFinePointer, useGSAP } from '@/lib/gsap'

interface MagneticProps {
  children: ReactNode
  strength?: number
  className?: string
}

export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const element = ref.current
      if (!element || !isFinePointer()) return

      const xTo = gsap.quickTo(element, 'x', { duration: 1, ease: 'elastic.out(1, 0.35)' })
      const yTo = gsap.quickTo(element, 'y', { duration: 1, ease: 'elastic.out(1, 0.35)' })

      const handleMove = (event: PointerEvent) => {
        const bounds = element.getBoundingClientRect()
        xTo((event.clientX - (bounds.left + bounds.width / 2)) * strength)
        yTo((event.clientY - (bounds.top + bounds.height / 2)) * strength)
      }

      const handleLeave = () => {
        xTo(0)
        yTo(0)
      }

      element.addEventListener('pointermove', handleMove)
      element.addEventListener('pointerleave', handleLeave)
      return () => {
        element.removeEventListener('pointermove', handleMove)
        element.removeEventListener('pointerleave', handleLeave)
      }
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={clsx('inline-block', className)}>
      {children}
    </div>
  )
}
