import { useRef, type ElementType } from 'react'
import { usePageTransition } from '@/hooks/usePageTransition'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'

interface SplitRevealProps {
  children: string
  as?: ElementType
  className?: string
  delay?: number
  waitForPage?: boolean
}

export function SplitReveal({ children, as: Tag = 'h2', className, delay = 0, waitForPage = false }: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const { isReady } = usePageTransition()

  useGSAP(
    () => {
      if (waitForPage && !isReady) return
      const element = ref.current
      if (!element) return

      const split = SplitText.create(element, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.4,
            stagger: 0.09,
            delay,
            scrollTrigger: waitForPage ? undefined : { trigger: element, start: 'top 88%', once: true },
          }),
      })

      return () => split.revert()
    },
    { dependencies: waitForPage ? [isReady] : [], scope: ref, revertOnUpdate: true },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
