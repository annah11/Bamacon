import clsx from 'clsx'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

interface FramedImageProps {
  src: string
  alt: string
  className?: string
  imageClassName?: string
}

const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

export function FramedImage({ src, alt, className, imageClassName }: FramedImageProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const frame = ref.current
      const image = frame?.querySelector('img')
      if (!frame || !image) return
      if (window.matchMedia(REDUCE_MOTION).matches) return

      gsap.fromTo(
        frame,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.35,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
        },
      )

      const media = gsap.matchMedia()
      media.add('(min-width: 768px) and (pointer: fine)', () => {
        gsap.fromTo(
          image,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={clsx('framed-image relative w-full', className)}>
      <div className="absolute inset-[0.65rem] overflow-hidden bg-navy shadow-[inset_0_0_0_1px_rgb(244_239_230/0.16)] sm:inset-[0.85rem]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={clsx('absolute inset-0 size-full object-cover', imageClassName)}
        />
      </div>
      <span className="framed-image__corner framed-image__corner--tl" aria-hidden="true" />
      <span className="framed-image__corner framed-image__corner--tr" aria-hidden="true" />
      <span className="framed-image__corner framed-image__corner--bl" aria-hidden="true" />
      <span className="framed-image__corner framed-image__corner--br" aria-hidden="true" />
    </div>
  )
}
