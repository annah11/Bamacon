import { Reveal } from '@/components/ui/Reveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SplitReveal } from '@/components/ui/SplitReveal'
import type { Project } from '@/data/projects'

interface ProjectOverviewProps {
  project: Project
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
  const details = [
    { label: 'Location', value: project.address },
    { label: 'Structure', value: project.structure },
    { label: 'Residences', value: project.bedrooms },
    { label: 'Parking', value: project.parking },
    { label: 'Status', value: project.status },
  ]

  return (
    <section className="bg-ivory py-28 md:py-40">
      <div className="container-luxe grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="01" className="text-ink/70">
              Overview
            </SectionLabel>
            <SplitReveal className="mt-8 font-display text-[clamp(2.6rem,4.8vw,5rem)] leading-[0.98]">
              {project.tagline}
            </SplitReveal>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal stagger={0.12} className="space-y-6 text-lg/relaxed text-ink/75">
            {project.description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal as="dl" stagger={0.06} className="mt-14 border-b border-ink/15">
            {details.map((detail) => (
              <div key={detail.label} className="grid grid-cols-[8rem_1fr] gap-6 border-t border-ink/15 py-5 md:grid-cols-[11rem_1fr]">
                <dt className="eyebrow pt-1 text-ink/50">{detail.label}</dt>
                <dd className="font-medium">{detail.value}</dd>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-14">
            <p className="eyebrow text-ink/50">Special features</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {project.features.map((feature) => (
                <li key={feature} className="rounded-full border border-ink/15 px-4 py-2 text-sm">
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
