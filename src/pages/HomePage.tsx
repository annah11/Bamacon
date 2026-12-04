import { CeoMessage } from '@/components/sections/CeoMessage'
import { Companies } from '@/components/sections/Companies'
import { FeaturedProjects } from '@/components/sections/FeaturedProjects'
import { Hero } from '@/components/sections/Hero'
import { Journal } from '@/components/sections/Journal'
import { Manifesto } from '@/components/sections/Manifesto'
import { SkylineReveal } from '@/components/sections/SkylineReveal'
import { Values } from '@/components/sections/Values'
import { Marquee } from '@/components/ui/Marquee'
import { projectPath } from '@/data/navigation'
import { projects } from '@/data/projects'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function HomePage() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <Manifesto />
      <Marquee
        variant="cards"
        items={projects.map((project) => ({
          label: project.name,
          caption: project.district,
          href: projectPath(project.slug),
        }))}
        className="bg-ivory py-8 sm:py-10"
      />
      <FeaturedProjects />
      <Values />
      <SkylineReveal />
      <Companies index="04" />
      <CeoMessage index="05" showLink />
      <Journal />
    </>
  )
}
