import { useLenis } from 'lenis/react'
import { ArrowUp } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { ButtonLink } from '@/components/ui/Button'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { contact } from '@/data/company'
import { primaryNav, projectPath } from '@/data/navigation'
import { projects } from '@/data/projects'
import { gsap, useGSAP } from '@/lib/gsap'

const WORDMARK = ['B', 'A', 'M', 'A', 'C', 'O', 'N']
const GOLD_LETTER_INDEX = 3
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const rootRef = useRef<HTMLElement>(null)
  const lenis = useLenis()

  useGSAP(
    () => {
      gsap.from('[data-wordmark-letter]', {
        yPercent: 100,
        duration: 1.4,
        stagger: 0.06,
        scrollTrigger: { trigger: '[data-wordmark]', start: 'top 95%', once: true },
      })
    },
    { scope: rootRef },
  )

  return (
    <footer ref={rootRef} className="relative overflow-hidden bg-ink text-ivory">
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10">
          <ParallaxImage src="/images/addis-night.webp" alt="" reveal={false} intensity={10} className="size-full" />
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink via-ink/55 to-ink" />
        <div className="container-luxe grid gap-14 py-32 md:py-44 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel className="text-ivory/70">Get in touch</SectionLabel>
            <SplitReveal className="mt-8 font-display text-[clamp(3.25rem,8vw,8.5rem)] leading-[0.92]">
              Let’s find your next address in Addis Ababa.
            </SplitReveal>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <ButtonLink to="/contact">Schedule a consultation</ButtonLink>
          </div>
        </div>
      </section>

      <div className="container-luxe grid gap-12 border-t border-ivory/10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img src="/images/logo-light.png" alt="Bamacon Real Estate" className="h-11 w-auto" loading="lazy" />
          <p className="mt-6 max-w-xs text-sm/relaxed text-ivory/60">
            Premier real estate in Ethiopia — redefining excellence through integrity, innovation and an unwavering commitment to quality.
          </p>
        </div>

        <FooterColumn title="Navigate" className="lg:col-span-2">
          {primaryNav.map((item) => (
            <TransitionLink key={item.to} to={item.to} className="hover:text-gold">
              {item.label}
            </TransitionLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Projects" className="lg:col-span-3">
          {projects.map((project) => (
            <TransitionLink key={project.slug} to={projectPath(project.slug)} className="hover:text-gold">
              {project.name}
            </TransitionLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact" className="lg:col-span-3">
          <a href={`tel:${contact.hotline}`} className="hover:text-gold">
            Hotline {contact.hotline}
          </a>
          <a href={contact.phoneHref} className="hover:text-gold">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="hover:text-gold">
            {contact.email}
          </a>
          <span className="text-ivory/60">
            {contact.office}
            <br />
            {contact.officeDetail}
          </span>
        </FooterColumn>
      </div>

      <div className="container-luxe">
        <p data-wordmark aria-hidden className="flex justify-between overflow-hidden text-[17vw] leading-[0.78] font-extrabold tracking-[-0.04em] 2xl:text-[17rem]">
          {WORDMARK.map((letter, index) => (
            <span key={index} data-wordmark-letter className={index === GOLD_LETTER_INDEX ? 'text-gold' : undefined}>
              {letter}
            </span>
          ))}
        </p>
      </div>

      <div className="container-luxe flex flex-col gap-4 border-t border-ivory/10 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {CURRENT_YEAR} Bamacon Real Estate. All rights reserved.</p>
        <button
          type="button"
          onClick={() => lenis?.scrollTo(0, { duration: 2 })}
          className="flex items-center gap-2 self-start uppercase tracking-[0.2em] transition-colors hover:text-gold"
        >
          Back to top
          <ArrowUp className="size-3.5" />
        </button>
      </div>
    </footer>
  )
}

interface FooterColumnProps {
  title: string
  className?: string
  children: ReactNode
}

function FooterColumn({ title, className, children }: FooterColumnProps) {
  return (
    <div className={className}>
      <p className="eyebrow mb-5 text-ivory/40">{title}</p>
      <div className="flex flex-col gap-2.5 text-sm text-ivory/85">{children}</div>
    </div>
  )
}
