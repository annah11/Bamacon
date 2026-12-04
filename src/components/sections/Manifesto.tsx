import { ArrowRight, Building2, Home, MapPin, Timer, type LucideIcon } from 'lucide-react'
import { useRef } from 'react'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { Counter } from '@/components/ui/Counter'
import { stats } from '@/data/company'
import { gsap, useGSAP } from '@/lib/gsap'

const REDUCE_MOTION = '(prefers-reduced-motion: reduce)'

const notes: Array<{ icon: LucideIcon; title: string; text: string; place: string }> = [
  { icon: Building2, title: 'Mixed use', text: 'Luxury apartments with everyday convenience.', place: 'lg:left-0 lg:top-[8%]' },
  { icon: Home, title: 'Residential', text: 'Welcoming homes in Addis Ababa.', place: 'lg:right-0 lg:top-[18%]' },
  { icon: Timer, title: '20+ years', text: 'Construction expertise behind every address.', place: 'lg:left-[4%] lg:bottom-[16%]' },
  { icon: MapPin, title: 'Kazanchis', text: 'A Bamacon address in Addis Ababa.', place: 'lg:right-[2%] lg:bottom-[8%]' },
]

export function Manifesto() {
  const rootRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root || window.matchMedia(REDUCE_MOTION).matches) return

      gsap.from('[data-who-copy]', {
        y: 20,
        duration: 0.9,
        stagger: 0.08,
        scrollTrigger: { trigger: root, start: 'top 80%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <section ref={rootRef} id="who-we-are" aria-labelledby="who-we-are-heading" className="who-yegara overflow-x-clip bg-ivory text-ink">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <clipPath id="who-wave-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.2,0.07 C0.08,0.16 0.02,0.3 0.09,0.45 C0.15,0.58 0.03,0.7 0.11,0.84 C0.17,0.95 0.32,0.9 0.48,0.97 C0.66,1.02 0.82,0.93 0.96,0.97 C1,0.98 1,0.9 1,0.84 L1,0.12 C0.86,0.03 0.68,0.1 0.5,0.05 C0.36,0.01 0.28,0.02 0.2,0.07 Z" />
        </clipPath>
      </svg>

      <div className="container-luxe py-16 sm:py-20 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8">
          <div className="min-w-0">
            <p data-who-copy className="text-[0.72rem] font-bold tracking-[0.22em] text-gold uppercase">
              Homes · Addis Ababa · Ethiopia
            </p>
            <h2
              id="who-we-are-heading"
              data-who-copy
              className="mt-4 max-w-[11em] font-sans text-[clamp(2.35rem,6vw,4.6rem)] leading-[0.98] font-extrabold tracking-[-0.04em]"
            >
              We are the premier
              <span className="mt-1 block text-gold">property developer</span>
              in Ethiopia.
            </h2>
            <p data-who-copy className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-ink/70 sm:text-base">
              Shaping Addis Ababa's skyline with homes that are strategically located, thoughtfully designed and built to last for generations.
            </p>
            <div data-who-copy className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TransitionLink
                to="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-gold-soft"
              >
                Discover our story
                <ArrowRight className="size-4" />
              </TransitionLink>
              <TransitionLink
                to="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 hover:border-ink/40"
              >
                View projects
              </TransitionLink>
            </div>
          </div>

          <div className="relative min-w-0 lg:pl-6">
            <div className="who-wave mx-auto aspect-[5/4] w-full max-w-xl overflow-hidden bg-[#efe8df] lg:max-w-none">
              <img
                src="/images/projects/kazanchis-day.webp"
                alt="Rendering of a Bamacon residential tower in Kazanchis"
                className="size-full object-cover"
              />
            </div>
            <ul className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2 lg:mt-0">
              {notes.map((note) => {
                const Icon = note.icon
                return (
                <li key={note.title} className={`lg:absolute lg:w-56 ${note.place}`}>
                  <article className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_14px_36px_rgb(23_32_51/0.1)]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold">{note.title}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-ink/60">{note.text}</span>
                    </span>
                  </article>
                </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid items-start gap-8 lg:mt-28 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[0.72rem] font-bold tracking-[0.22em] text-gold uppercase">Where we build</p>
            <h3 className="mt-3 font-sans text-[clamp(2rem,4vw,3.2rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
              Mixed use and residential.
            </h3>
            <p className="mt-4 max-w-sm text-[0.98rem] leading-relaxed text-ink/70">
              Over twenty years of construction expertise behind every address.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-x-6 gap-y-5 sm:grid-cols-4 lg:col-span-8 lg:items-center">
            {stats.map((stat) => (
              <p key={stat.label}>
                <Counter value={stat.value} suffix={stat.suffix} className="block font-display text-[clamp(2.4rem,4.6vw,4.60rem)] leading-none" />
                <span className="mt-3 block max-w-[11rem] text-sm leading-snug text-ink/60">{stat.label}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
