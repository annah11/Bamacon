import { ExternalButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { InquiryForm } from '@/components/sections/InquiryForm'
import { MapEmbed } from '@/components/sections/MapEmbed'
import type { Project } from '@/data/projects'
import { directionsUrl } from '@/lib/maps'

interface ProjectContactProps {
  project: Project
  index: string
}

export function ProjectContact({ project, index }: ProjectContactProps) {
  return (
    <section className="bg-ivory py-28 md:py-40">
      <div className="container-luxe grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index={index} className="text-ink/70">
            Location
          </SectionLabel>
          <SplitReveal className="mt-8 font-display text-[clamp(2.6rem,4.8vw,5rem)] leading-[0.95]">
            {`Find ${project.name} in ${project.district}.`}
          </SplitReveal>
          <p className="mt-6 max-w-sm text-ink/65">{project.address}</p>
          <Reveal>
            <MapEmbed query={project.mapQuery} title={`Map showing ${project.name}`} className="mt-10 aspect-[4/3]" />
          </Reveal>
          <ExternalButtonLink href={directionsUrl(project.mapQuery)} variant="outline-dark" className="mt-8">
            Get directions
          </ExternalButtonLink>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionLabel className="text-ink/70">Request more information</SectionLabel>
          <h2 className="mt-8 mb-14 font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-none">
            Speak with our sales team about {project.name}.
          </h2>
          <InquiryForm defaultProject={project.name} />
        </div>
      </div>
    </section>
  )
}
