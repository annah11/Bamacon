import { ArrowLeft } from 'lucide-react'
import { useRef } from 'react'
import { useParams } from 'react-router-dom'
import { PostBody } from '@/components/blog/PostBody'
import { PostCard } from '@/components/blog/PostCard'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { findPost, formatPostDate, relatedPosts } from '@/data/blog'
import { contact } from '@/data/company'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { usePageTransition } from '@/hooks/usePageTransition'
import { gsap, useGSAP } from '@/lib/gsap'
import { NotFoundPage } from './NotFoundPage'

export function BlogPostPage() {
  const { slug } = useParams()
  const post = findPost(slug)
  useDocumentTitle(post?.title)
  const heroRef = useRef<HTMLElement>(null)
  const { isReady } = usePageTransition()

  useGSAP(
    () => {
      if (!post) return
      gsap.to('[data-post-cover]', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      if (!isReady) return
      gsap
        .timeline()
        .from('[data-post-cover]', { scale: 1.25, duration: 2 })
        .from('[data-post-fade]', { y: 30, opacity: 0, duration: 1.2, stagger: 0.1 }, 0.2)
    },
    { dependencies: [isReady, post], scope: heroRef, revertOnUpdate: true },
  )

  if (!post) return <NotFoundPage />

  return (
    <>
      <section ref={heroRef} className="relative flex min-h-[88svh] items-end overflow-hidden bg-ink pt-40 pb-14 text-ivory">
        <div className="absolute inset-0">
          <img data-post-cover src={post.cover} alt="" className="size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-b from-ink/80 via-ink/45 to-ink/95" />
        </div>
        <div className="container-luxe relative">
          <div data-post-fade>
            <TransitionLink to="/blog" className="eyebrow inline-flex items-center gap-2 text-ivory/70 transition-colors hover:text-gold">
              <ArrowLeft className="size-3.5" /> All articles
            </TransitionLink>
          </div>
          <p data-post-fade className="eyebrow mt-8 flex flex-wrap gap-x-4 gap-y-2 text-ivory/70">
            <span className="text-gold">{post.categories.join(' · ')}</span>
            <span>{formatPostDate(post.date)}</span>
            <span>{post.readingMinutes} min read</span>
          </p>
          <h1 data-post-fade lang={post.lang} className="mt-6 max-w-5xl font-display text-[clamp(2.4rem,5.6vw,5.5rem)] leading-[1.02]">
            {post.title}
          </h1>
        </div>
      </section>

      <article className="bg-ivory py-20 md:py-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <aside className="order-2 lg:order-1 lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <SectionLabel className="text-ink/60">Written by Bamacon</SectionLabel>
              <p className="mt-4 text-sm text-ink/60">Bamacon Real Estate — premier property developer in Addis Ababa.</p>
              <div className="mt-8 flex flex-col items-start gap-3">
                <ButtonLink to="/contact" variant="dark">
                  Enquire now
                </ButtonLink>
                <a href={`tel:${contact.hotline}`} className="eyebrow text-ink/60 transition-colors hover:text-gold">
                  Or call {contact.hotline}
                </a>
              </div>
            </div>
          </aside>
          <div className="order-1 lg:order-2 lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-5">
            <PostBody blocks={post.blocks} lang={post.lang} />
          </div>
        </div>
      </article>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-luxe">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel className="text-ink/70">Keep reading</SectionLabel>
              <h2 className="mt-6 font-display text-[clamp(2.4rem,4.4vw,4.25rem)] leading-none">More from the journal</h2>
            </div>
            <ButtonLink to="/blog" variant="dark">
              All articles
            </ButtonLink>
          </div>
          <Reveal stagger={0.1} className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-3">
            {relatedPosts(post).map((related) => (
              <PostCard key={related.slug} post={related} />
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
