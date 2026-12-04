export interface Segment {
  text: string
  bold?: boolean
  href?: string
}

export type PostBlock =
  | { type: 'paragraph'; content: Segment[] }
  | { type: 'heading'; level: 2 | 3; content: Segment[] }
  | { type: 'quote'; content: Segment[] }
  | { type: 'list'; ordered: boolean; items: Segment[][] }
  | { type: 'image'; src: string; alt: string }
  | { type: 'divider' }

export interface Post {
  slug: string
  title: string
  date: string
  categories: string[]
  cover: string
  excerpt: string
  readingMinutes: number
  lang?: string
  blocks: PostBlock[]
}
