import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { formatPostDate } from '@/data/blog'
import { postPath } from '@/data/navigation'
import type { Post } from '@/data/post-types'

interface PostCardProps {
  post: Post
  className?: string
}

export function PostCard({ post, className }: PostCardProps) {
  return (
    <TransitionLink to={postPath(post.slug)} data-cursor="Read" className={clsx('group block', className)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sand">
        <img
          src={post.cover}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-[scale] duration-[1.4s] ease-out-expo group-hover:scale-110"
        />
        <span className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-ivory/90 text-ink opacity-0 transition-[opacity,rotate] duration-700 ease-out-expo group-hover:rotate-45 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <p className="eyebrow mt-6 flex flex-wrap gap-x-3 gap-y-1 text-ink/50">
        <span className="text-ink">{post.categories[0]}</span>
        <span>{formatPostDate(post.date)}</span>
        <span>{post.readingMinutes} min read</span>
      </p>
      <h3 lang={post.lang} className="mt-3 text-xl/snug font-semibold transition-colors group-hover:text-navy">
        {post.title}
      </h3>
    </TransitionLink>
  )
}
