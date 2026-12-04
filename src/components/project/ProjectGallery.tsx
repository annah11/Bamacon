import clsx from 'clsx'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { Reveal } from '@/components/ui/Reveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SplitReveal } from '@/components/ui/SplitReveal'
import type { Project } from '@/data/projects'

interface ProjectGalleryProps {
  project: Project
}

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const [leadImage, ...otherImages] = project.gallery

  return (
    <section className="bg-ink py-28 text-ivory md:py-40">
      <div className="container-luxe">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="02" className="text-ivory/70">
              Gallery
            </SectionLabel>
            <SplitReveal className="mt-8 font-display text-[clamp(2.8rem,6vw,6.5rem)] leading-[0.92]">
              {`A closer look at ${project.name}.`}
            </SplitReveal>
          </div>
          <p className="max-w-xs text-sm text-ivory/55">Architectural renderings and site imagery. Final finishes may vary.</p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-12 md:gap-6">
          <ParallaxImage
            src={leadImage}
            alt={`${project.name} exterior`}
            className={clsx('aspect-[4/5] rounded-sm md:aspect-[16/10]', project.video ? 'md:col-span-8' : 'md:col-span-12')}
          />
          {project.video && (
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-sm md:col-span-4 md:aspect-auto">
              <video src={project.video} className="absolute inset-0 size-full object-cover" autoPlay muted loop playsInline preload="metadata" />
              <span className="eyebrow absolute bottom-5 left-5 rounded-full bg-ink/60 px-3 py-1.5 backdrop-blur">Film</span>
            </Reveal>
          )}
          {otherImages.map((image, index) => (
            <ParallaxImage
              key={image}
              src={image}
              alt={`${project.name} view ${index + 2}`}
              className={clsx('aspect-[4/3] rounded-sm', otherImages.length === 1 ? 'md:col-span-12 md:aspect-[21/9]' : 'md:col-span-6')}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
