import clsx from 'clsx'
import { useMemo, useRef, useState } from 'react'
import { ProjectCard } from '@/components/project/ProjectCard'
import { PageHero } from '@/components/sections/PageHero'
import { projects, type ProjectStatus } from '@/data/projects'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

type Filter = 'All' | ProjectStatus

const FILTERS: Filter[] = ['All', 'Under construction', 'Completed']

export function ProjectsPage() {
  useDocumentTitle('Projects')
  const gridRef = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<Filter>('All')

  const visibleProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.status === filter)),
    [filter],
  )

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-project-card]').forEach((card, index) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          duration: 1.4,
          delay: (index % 2) * 0.12,
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        })
      })
      ScrollTrigger.refresh()
    },
    { dependencies: [filter], scope: gridRef, revertOnUpdate: true },
  )

  return (
    <>
      <PageHero
        label="Our portfolio"
        lines={['Homes that', <em key="accent" className="text-gold">shape the city</em>]}
        description="From Kazanchis to Piyassa, every Bamacon project is selected for its location, designed for modern living and built for strong long-term value."
        image="/images/addis-day.webp"
        aside={<span className="font-display text-7xl leading-none">{String(projects.length).padStart(2, '0')}<span className="ml-3 align-top font-sans text-xs tracking-[0.2em] text-ivory/60 uppercase">Projects</span></span>}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-luxe">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-ink/15 pb-8">
            <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={filter === item}
                  onClick={() => setFilter(item)}
                  className={clsx(
                    'rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-500',
                    filter === item ? 'bg-ink text-ivory' : 'bg-ink/5 text-ink/70 hover:bg-ink/10 hover:text-ink',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <p className="eyebrow text-ink/50">
              Showing {String(visibleProjects.length).padStart(2, '0')} of {String(projects.length).padStart(2, '0')}
            </p>
          </div>

          <div ref={gridRef} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <div key={project.slug} data-project-card>
                <ProjectCard project={project} index={projects.indexOf(project)} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
