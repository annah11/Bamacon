import clsx from 'clsx'
import { useMemo, useRef, useState } from 'react'
import { PostCard } from '@/components/blog/PostCard'
import { PageHero } from '@/components/sections/PageHero'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { Reveal } from '@/components/ui/Reveal'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { formatPostDate, postCategories, sortedPosts } from '@/data/blog'
import { postPath } from '@/data/navigation'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

const [featured, ...archive] = sortedPosts

export function BlogPage() {
  useDocumentTitle('Blog')
  const gridRef = useRef<HTMLDivElement>(null)
  const [category, setCategory] = useState('All')

  const visible = useMemo(
    () => (category === 'All' ? archive : sortedPosts.filter((post) => post.categories.includes(category))),
    [category],
  )

  useGSAP(
    () => {
      gsap.from('[data-post-card]', { y: 60, opacity: 0, duration: 1.1, stagger: 0.08 })
      ScrollTrigger.refresh()
    },
    { dependencies: [category], scope: gridRef, revertOnUpdate: true },
  )

  return (
    <>
      <PageHero
        label="The Bamacon journal"
        lines={['News, insight', <em key="accent" className="text-gold">& the city</em>]}
        description="Market insight on Addis Ababa’s most sought-after neighbourhoods, buying guides, and news from inside Bamacon."
        image="/images/addis-night.webp"
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-luxe">
          <TransitionLink to={postPath(featured.slug)} data-cursor="Read" className="group grid gap-10 lg:grid-cols-12 lg:items-center">
            <ParallaxImage src={featured.cover} alt="" className="aspect-[4/3] rounded-sm lg:col-span-7" />
            <Reveal className="lg:col-span-5">
              <p className="eyebrow flex flex-wrap gap-3 text-ink/50">
                <span className="text-gold">Latest</span>
                <span className="text-ink">{featured.categories.join(' · ')}</span>
                <span>{formatPostDate(featured.date)}</span>
              </p>
              <h2 lang={featured.lang} className="mt-6 font-display text-[clamp(2.2rem,4vw,3.75rem)] leading-[1.02] transition-colors group-hover:text-navy">
                {featured.title}
              </h2>
              <p lang={featured.lang} className="mt-6 text-lg text-ink/65">
                {featured.excerpt}
              </p>
              <span className="mt-8 inline-block border-b-2 border-gold pb-1 text-sm font-semibold">Read article · {featured.readingMinutes} min</span>
            </Reveal>
          </TransitionLink>

          <div className="mt-24 flex flex-wrap items-center justify-between gap-6 border-b border-ink/15 pb-8">
            <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-2">
              {postCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={clsx(
                    'rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-500',
                    category === item ? 'bg-ink text-ivory' : 'bg-ink/5 text-ink/70 hover:bg-ink/10 hover:text-ink',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <p className="eyebrow text-ink/50">{visible.length} articles</p>
          </div>

          <div ref={gridRef} className="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((post) => (
              <div key={post.slug} data-post-card>
                <PostCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
