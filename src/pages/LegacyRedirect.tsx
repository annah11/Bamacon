import { Navigate, useParams } from 'react-router-dom'
import { findPost } from '@/data/blog'
import { postPath } from '@/data/navigation'
import { NotFoundPage } from './NotFoundPage'

const LEGACY_PAGES: Record<string, string> = {
  'about-us': '/about',
  'blog-grid': '/blog',
}

export function LegacyRedirect() {
  const { slug = '' } = useParams()
  const target = LEGACY_PAGES[slug] ?? (findPost(slug) ? postPath(slug) : null)
  return target ? <Navigate to={target} replace /> : <NotFoundPage />
}
