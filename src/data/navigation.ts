import { projects } from './projects'

export interface NavItem {
  label: string
  to: string
}

export const primaryNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export const projectPath = (slug: string) => `/projects/${slug}`

export const postPath = (slug: string) => `/blog/${slug}`

export const getRouteLabel = (path: string) => {
  const project = projects.find((item) => projectPath(item.slug) === path)
  if (project) return project.name
  if (path.startsWith('/blog/')) return 'Journal'
  return primaryNav.find((item) => item.to === path)?.label ?? 'Bamacon'
}
