import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { projectPath } from '@/data/navigation'
import type { Project } from '@/data/projects'

interface ProjectCardProps {
  project: Project
  index: number
  className?: string
}

export function ProjectCard({ project, index, className }: ProjectCardProps) {
  return (
    <TransitionLink
      to={projectPath(project.slug)}
      data-cursor="View"
      className={clsx('group block overflow-hidden rounded-2xl bg-white text-ink shadow-[0_10px_28px_rgb(11_12_30/0.06)] transition-colors duration-300 hover:bg-gold', className)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.cover}
          alt={`${project.name} by Bamacon Real Estate`}
          loading="lazy"
          className="size-full object-cover"
        />
        <StatusBadge status={project.status} className="absolute top-3 left-3" />
      </div>
      <div className="p-4">
        <p className="text-[0.62rem] font-semibold tracking-[0.14em] text-ink/45 uppercase">
          {String(index + 1).padStart(2, '0')} · {project.district}
        </p>
        <h3 className="mt-2 text-lg leading-snug font-semibold">{project.name}</h3>
        <p className="mt-1 text-sm text-ink/60">
          {project.structure} · {project.bedrooms}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 text-[0.68rem] font-semibold tracking-[0.14em] uppercase">
          View
          <ArrowUpRight className="size-3.5" />
        </span>
      </div>
    </TransitionLink>
  )
}
