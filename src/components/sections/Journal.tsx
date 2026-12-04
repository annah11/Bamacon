import { ArrowRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { formatPostDate, sortedPosts } from '@/data/blog'
import { postPath } from '@/data/navigation'
import type { Post } from '@/data/post-types'

const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'
const stories = sortedPosts.slice(0, 4)
const [featured, ...rest] = stories

function StoryCard({ post }: { post: Post }) {
  return (
    <TransitionLink
      to={postPath(post.slug)}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-white text-ink shadow-[0_10px_28px_rgb(11_12_30/0.06)] transition-colors duration-300 hover:bg-gold"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={post.cover} alt="" className="size-full object-cover" />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-2.5 py-1 text-[0.58rem] font-semibold tracking-[0.14em] text-ink uppercase">
          {post.categories[0]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-[0.62rem] font-semibold tracking-[0.14em] text-ink/45 uppercase">
          {formatPostDate(post.date)} · {post.readingMinutes} min
        </p>
        <h3 lang={post.lang} className="mt-2 line-clamp-3 text-[0.95rem] leading-snug font-semibold">
          {post.title}
        </h3>
      </div>
    </TransitionLink>
  )
}

export function Journal() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !window.matchMedia(REDUCE_MOTION).matches) return
    video.pause()
  }, [])

  return (
    <section className="bg-ivory text-ink">
      <div className="container-luxe py-16 sm:py-20 md:py-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="06">News & insights</SectionLabel>
            <SplitReveal className="mt-6 max-w-3xl font-display text-[clamp(2.15rem,5vw,4.6rem)] leading-[0.96]">
              Stories from the sites and the city.
            </SplitReveal>
          </div>
          <div className="flex max-w-sm flex-col items-start gap-6 lg:items-end">
            <p className="text-ink/65 lg:text-right">
              Market insight on Addis Ababa’s most sought-after neighbourhoods, and news from inside Bamacon.
            </p>
            <ButtonLink to="/blog" variant="dark">
              Read the journal
            </ButtonLink>
          </div>
        </div>

        {featured && (
          <TransitionLink
            to={postPath(featured.slug)}
            className="relative isolate mt-10 block overflow-hidden rounded-[1.75rem] text-ivory shadow-[0_18px_50px_rgb(11_12_30/0.12)] sm:mt-14"
          >
            <video
              ref={videoRef}
              className="absolute top-1/2 left-1/2 h-[130%] w-[130%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover blur-md"
              src="/videos/alpha.mp4"
              poster={featured.cover}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />
            <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/35 to-ink/20" aria-hidden="true" />
            <div className="relative flex min-h-[22rem] flex-col justify-between gap-8 p-6 sm:min-h-[24rem] sm:p-10 lg:min-h-[22rem] lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-[0.68rem] font-semibold tracking-[0.18em] text-ivory/75 uppercase">
                  Latest · {formatPostDate(featured.date)} · {featured.readingMinutes} min read
                </p>
                <p className="mt-3 text-[0.68rem] font-semibold tracking-[0.16em] text-gold uppercase">{featured.categories[0]}</p>
                <h3 lang={featured.lang} className="mt-4 max-w-[16em] font-display text-[clamp(1.7rem,3.2vw,3rem)] leading-[1.05]">
                  {featured.title}
                </h3>
                <p lang={featured.lang} className="mt-4 line-clamp-3 max-w-xl text-sm leading-relaxed text-ivory/85 sm:text-base">
                  {featured.excerpt}
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-ivory/40 px-4 py-2 text-[0.68rem] font-semibold tracking-[0.16em] uppercase">
                Read story
                <ArrowRight className="size-3.5" />
              </span>
            </div>
          </TransitionLink>
        )}

        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {rest.map((post) => (
            <StoryCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
