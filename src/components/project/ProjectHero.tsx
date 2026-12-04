import { useRef } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { Project } from '@/data/projects'
import { usePageTransition } from '@/hooks/usePageTransition'
import { gsap, useGSAP } from '@/lib/gsap'

interface ProjectHeroProps {
  project: Project
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const { isReady } = usePageTransition()

  const facts = [
    { label: 'Structure', value: project.structure },
    { label: 'Residences', value: project.bedrooms },
    { label: 'Parking', value: project.parking },
    { label: 'Type', value: project.category },
  ]

  useGSAP(
    () => {
      gsap.to('[data-project-hero-image]', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: rootRef },
  )

  useGSAP(
    () => {
      if (!isReady) return
      gsap
        .timeline()
        .from('[data-project-hero-image]', { scale: 1.35, duration: 2.4 })
        .from('[data-project-hero-line]', { yPercent: 115, duration: 1.5 }, 0.1)
        .from('[data-project-hero-fade]', { y: 24, opacity: 0, duration: 1.2, stagger: 0.07 }, 0.4)
    },
    { dependencies: [isReady], scope: rootRef, revertOnUpdate: true },
  )

  return (
    <section ref={rootRef} className="relative flex min-h-svh items-end overflow-hidden bg-ink pt-40 text-ivory">
      <div className="absolute inset-0">
        <img data-project-hero-image src={project.cover} alt={`${project.name} by Bamacon Real Estate`} className="size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-b from-ink/70 via-ink/20 to-ink/95" />
      </div>

      <div className="container-luxe relative pb-10 md:pb-14">
        <div data-project-hero-fade className="flex flex-wrap items-center gap-4">
          <SectionLabel className="text-ivory/80">{project.district} · Addis Ababa</SectionLabel>
          <StatusBadge status={project.status} />
        </div>
        <h1 className="mt-6 overflow-hidden pb-[0.05em] font-display text-[clamp(4rem,14vw,15rem)] leading-[0.85] tracking-[-0.03em]">
          <span data-project-hero-line className="block">
            {project.name}
          </span>
        </h1>
        <p data-project-hero-fade className="mt-6 max-w-xl font-display text-2xl text-ivory/85 italic md:text-3xl">
          {project.tagline}
        </p>

        <dl className="mt-12 grid grid-cols-2 border-t border-ivory/15 md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} data-project-hero-fade className="border-ivory/15 py-5 pr-4 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
              <dt className="eyebrow text-ivory/50">{fact.label}</dt>
              <dd className="mt-2 text-base font-medium md:text-lg">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
