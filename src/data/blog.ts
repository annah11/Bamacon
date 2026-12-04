import type { Post } from './post-types'
import { posts } from './posts'

const dateFormatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export const formatPostDate = (date: string) => dateFormatter.format(new Date(`${date}T00:00:00`))

export const sortedPosts: Post[] = [...posts].sort((a, b) => b.date.localeCompare(a.date))

export const postCategories = ['All', ...new Set(sortedPosts.flatMap((post) => post.categories))]

export const findPost = (slug?: string) => sortedPosts.find((post) => post.slug === slug)

export const relatedPosts = (post: Post, count = 3) => {
  const others = sortedPosts.filter((candidate) => candidate.slug !== post.slug)
  const sharesCategory = (candidate: Post) => candidate.categories.some((category) => post.categories.includes(category))
  return [...others.filter(sharesCategory), ...others.filter((candidate) => !sharesCategory(candidate))].slice(0, count)
}
