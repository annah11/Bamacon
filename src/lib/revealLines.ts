import { gsap, SplitText } from '@/lib/gsap'

const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

/** Line-masked entrance. Skipped when the user prefers reduced motion. */
export function revealLines(element: Element, aria: 'auto' | 'none' = 'auto') {
  if (window.matchMedia(REDUCE_MOTION).matches) return () => {}

  const split = SplitText.create(element, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    aria,
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.15,
        stagger: 0.07,
        scrollTrigger: { trigger: element, start: 'top 86%', once: true },
      }),
  })

  return () => split.revert()
}
