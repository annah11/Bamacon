import { useParams } from 'react-router-dom'
import { Amenities } from '@/components/project/Amenities'
import { FloorPlans } from '@/components/project/FloorPlans'
import { NextProject } from '@/components/project/NextProject'
import { ProjectContact } from '@/components/project/ProjectContact'
import { ProjectGallery } from '@/components/project/ProjectGallery'
import { ProjectHero } from '@/components/project/ProjectHero'
import { ProjectOverview } from '@/components/project/ProjectOverview'
import { findProject, getNextProject } from '@/data/projects'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = findProject(slug)
  useDocumentTitle(project?.name)

  if (!project) return <NotFoundPage />

  const hasPlans = project.plans.length > 0
  const sectionIndex = (position: number) => String(position + (hasPlans ? 1 : 0)).padStart(2, '0')

  return (
    <>
      <ProjectHero project={project} />
      <ProjectOverview project={project} />
      <ProjectGallery project={project} />
      {hasPlans && <FloorPlans plans={project.plans} projectName={project.name} />}
      <Amenities index={sectionIndex(3)} />
      <ProjectContact project={project} index={sectionIndex(4)} />
      <NextProject project={getNextProject(project.slug)} />
    </>
  )
}
