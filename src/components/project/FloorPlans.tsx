import clsx from 'clsx'
import { useRef, useState } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SplitReveal } from '@/components/ui/SplitReveal'
import type { FloorPlan } from '@/data/projects'
import { gsap, useGSAP } from '@/lib/gsap'

interface FloorPlansProps {
  plans: FloorPlan[]
  projectName: string
}

export function FloorPlans({ plans, projectName }: FloorPlansProps) {
  const viewerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activePlan = plans[activeIndex]

  useGSAP(
    () => {
      gsap.fromTo('[data-plan-image]', { opacity: 0, scale: 0.96, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 1 })
    },
    { dependencies: [activeIndex], scope: viewerRef },
  )

  return (
    <section className="bg-sand py-28 md:py-40">
      <div className="container-luxe grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionLabel index="03" className="text-ink/70">
            Floor plans
          </SectionLabel>
          <SplitReveal className="mt-8 font-display text-[clamp(2.6rem,4.8vw,5rem)] leading-[0.95]">
            Layouts made for living.
          </SplitReveal>
          <div role="tablist" aria-label={`${projectName} floor plans`} className="mt-12 flex flex-wrap gap-2 lg:flex-col lg:gap-0">
            {plans.map((plan, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={plan.image}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={clsx(
                    'group flex items-center justify-between rounded-full border px-5 py-2.5 text-sm transition-colors duration-500 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-5 lg:text-left',
                    isActive ? 'border-ink bg-ink text-ivory lg:border-ink/15 lg:bg-transparent lg:text-ink' : 'border-ink/20 text-ink/60 hover:text-ink lg:border-ink/15',
                  )}
                >
                  <span className={clsx('lg:font-display lg:text-3xl', isActive && 'lg:italic')}>{plan.name}</span>
                  <span className={clsx('hidden size-2 rounded-full bg-gold transition-transform duration-500 lg:block', isActive ? 'scale-100' : 'scale-0')} />
                </button>
              )
            })}
          </div>
        </div>

        <div ref={viewerRef} className="lg:col-span-7 lg:col-start-6" role="tabpanel">
          <div className="relative grid aspect-[5/6] place-items-center overflow-hidden rounded-sm bg-white p-6 md:p-12">
            <img
              key={activePlan.image}
              data-plan-image
              src={activePlan.image}
              alt={`${projectName} floor plan — ${activePlan.name}`}
              className="size-full object-contain"
            />
            <span className="eyebrow absolute bottom-5 left-5 text-ink/40">
              {String(activeIndex + 1).padStart(2, '0')} / {String(plans.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
