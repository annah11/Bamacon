import { useRef, type ElementType, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

interface RevealProps {
  children: ReactNode
  as?: ElementType
  className?: string
  stagger?: number
  delay?: number
  y?: number
}

export function Reveal({ children, as: Tag = 'div', className, stagger = 0, delay = 0, y = 48 }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const element = ref.current
      if (!element) return
      gsap.from(stagger ? element.children : element, {
        y,
        opacity: 0,
        duration: 1.3,
        stagger,
        delay,
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
