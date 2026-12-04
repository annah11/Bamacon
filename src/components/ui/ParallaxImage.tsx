import clsx from 'clsx'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  intensity?: number
  reveal?: boolean
  eager?: boolean
}

export function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  intensity = 9,
  reveal = true,
  eager = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const frame = ref.current
      const image = frame?.querySelector('img')
      if (!frame || !image) return

      gsap.fromTo(
        image,
        { yPercent: -intensity, scale: 1.25 },
        {
          yPercent: intensity,
          scale: 1.25,
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )

      if (!reveal) return
      gsap.from(frame, {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.6,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={clsx('relative overflow-hidden', className)}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={clsx('absolute inset-0 size-full object-cover', imageClassName)}
      />
    </div>
  )
}
