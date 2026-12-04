import { useEffect, useRef } from 'react'

const CAN_GLOW = '(hover: hover) and (pointer: fine)'
const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

const POSITION_EASE = 0.12
const OPACITY_EASE = 0.07

/**
 * Tracks the pointer inside an element and writes `--glow-x`, `--glow-y`,
 * and `--glow-opacity` without React state. Movement is eased so the light
 * follows with a short delay. Touch-only devices and reduced motion are skipped.
 */
export function usePointerGlow<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!window.matchMedia(CAN_GLOW).matches) return
    if (window.matchMedia(REDUCE_MOTION).matches) return

    let frame = 0
    let running = true
    let inside = false
    let clientX = 0
    let clientY = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let targetOpacity = 0
    let currentOpacity = 0

    const write = () => {
      element.style.setProperty('--glow-x', `${currentX}px`)
      element.style.setProperty('--glow-y', `${currentY}px`)
      element.style.setProperty('--glow-opacity', currentOpacity.toFixed(3))
    }

    const tick = () => {
      if (!running) return

      if (inside) {
        const rect = element.getBoundingClientRect()
        targetX = clientX - rect.left
        targetY = clientY - rect.top
      }

      currentX += (targetX - currentX) * POSITION_EASE
      currentY += (targetY - currentY) * POSITION_EASE
      currentOpacity += (targetOpacity - currentOpacity) * OPACITY_EASE

      const settled =
        Math.abs(targetX - currentX) < 0.35 &&
        Math.abs(targetY - currentY) < 0.35 &&
        Math.abs(targetOpacity - currentOpacity) < 0.008

      if (settled) {
        currentX = targetX
        currentY = targetY
        currentOpacity = targetOpacity
      }

      write()

      if (inside || !settled) {
        frame = requestAnimationFrame(tick)
      } else {
        frame = 0
      }
    }

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      clientX = event.clientX
      clientY = event.clientY

      const rect = element.getBoundingClientRect()
      targetX = clientX - rect.left
      targetY = clientY - rect.top

      if (!inside) {
        currentX = targetX
        currentY = targetY
        inside = true
      }

      targetOpacity = 1
      start()
    }

    const onLeave = () => {
      inside = false
      targetOpacity = 0
      start()
    }

    element.addEventListener('pointermove', onMove, { passive: true })
    element.addEventListener('pointerleave', onLeave)
    element.addEventListener('pointercancel', onLeave)

    return () => {
      running = false
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
      element.removeEventListener('pointercancel', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return ref
}
