import { Fragment, type ReactNode } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import type { PostBlock, Segment } from '@/data/post-types'

const linkClasses = 'font-medium text-navy underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold'

function withLineBreaks(text: string) {
  return text.split('\n').map((line, index) => (
    <Fragment key={index}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ))
}

function renderSegment(segment: Segment, key: number) {
  let node: ReactNode = withLineBreaks(segment.text)
  if (segment.bold) node = <strong className="font-semibold text-ink">{node}</strong>
  if (!segment.href) return <Fragment key={key}>{node}</Fragment>
  if (segment.href.startsWith('/')) {
    return (
      <TransitionLink key={key} to={segment.href} className={linkClasses}>
        {node}
      </TransitionLink>
    )
  }
  const isWeb = segment.href.startsWith('http')
  return (
    <a key={key} href={segment.href} className={linkClasses} target={isWeb ? '_blank' : undefined} rel={isWeb ? 'noreferrer' : undefined}>
      {node}
    </a>
  )
}

const renderSegments = (segments: Segment[]) => segments.map(renderSegment)

function renderBlock(block: PostBlock, index: number) {
  switch (block.type) {
    case 'paragraph':
      return <p key={index}>{renderSegments(block.content)}</p>
    case 'heading':
      return block.level === 2 ? (
        <h2 key={index} className="pt-6 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-tight text-ink">
          {renderSegments(block.content)}
        </h2>
      ) : (
        <h3 key={index} className="pt-4 text-xl font-semibold text-ink">
          {renderSegments(block.content)}
        </h3>
      )
    case 'quote':
      return (
        <blockquote key={index} className="border-l-2 border-gold pl-6 text-ink/80">
          {renderSegments(block.content)}
        </blockquote>
      )
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul'
      return (
        <List key={index} className={block.ordered ? 'list-decimal space-y-3 pl-6 marker:text-gold' : 'space-y-3'}>
          {block.items.map((item, itemIndex) => (
            <li key={itemIndex} className={block.ordered ? 'pl-2' : 'relative pl-6'}>
              {!block.ordered && <span className="absolute top-[0.7em] left-0 size-1.5 rounded-full bg-gold" />}
              {renderSegments(item)}
            </li>
          ))}
        </List>
      )
    }
    case 'image':
      return (
        <figure key={index} className="py-4">
          <img src={block.src} alt={block.alt} loading="lazy" className="w-full rounded-sm" />
        </figure>
      )
    case 'divider':
      return <hr key={index} className="border-ink/10" />
  }
}

interface PostBodyProps {
  blocks: PostBlock[]
  lang?: string
}

export function PostBody({ blocks, lang }: PostBodyProps) {
  return (
    <div lang={lang} className="space-y-6 text-lg/relaxed text-ink/75">
      {blocks.map(renderBlock)}
    </div>
  )
}
