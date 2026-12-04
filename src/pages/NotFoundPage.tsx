import { ButtonLink } from '@/components/ui/Button'
import { PageHero } from '@/components/sections/PageHero'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Page not found')

  return (
    <PageHero
      label="Error 404"
      lines={['This address', <em key="accent" className="text-gold">isn’t on our map</em>]}
      description="The page you were looking for may have moved. Our projects, however, are right where we left them."
      aside={<ButtonLink to="/projects">Explore projects</ButtonLink>}
    />
  )
}
