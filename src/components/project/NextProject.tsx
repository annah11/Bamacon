import { ArrowRight } from 'lucide-react'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { projectPath } from '@/data/navigation'
import type { Project } from '@/data/projects'

interface NextProjectProps {
  project: Project
}

export function NextProject({ project }: NextProjectProps) {
  return (
    <TransitionLink to={projectPath(project.slug)} data-cursor="Next" className="group relative block h-[80svh] overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0 opacity-60 transition-opacity duration-1000 group-hover:opacity-85">
        <ParallaxImage src={project.cover} alt="" reveal={false} className="size-full" />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-ink/60" />
      <div className="container-luxe relative flex h-full flex-col justify-end pb-14">
        <p className="eyebrow text-ivory/70">Next project</p>
        <div className="mt-4 flex items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(4rem,12vw,13rem)] leading-[0.85] transition-transform duration-1000 ease-out-expo group-hover:translate-x-4">
            {project.name}
          </h2>
          <span className="mb-4 grid size-16 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform duration-700 ease-out-expo group-hover:translate-x-2 md:size-24">
            <ArrowRight className="size-6" strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </TransitionLink>
  )
}
