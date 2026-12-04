import { ButtonLink } from '@/components/ui/Button'
import { ParallaxImage } from '@/components/ui/ParallaxImage'
import { Reveal } from '@/components/ui/Reveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { CeoMessage } from '@/components/sections/CeoMessage'
import { Companies } from '@/components/sections/Companies'
import { PageHero } from '@/components/sections/PageHero'
import { Stats } from '@/components/sections/Stats'
import { pillars, testimonial } from '@/data/company'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function AboutPage() {
  useDocumentTitle('About')

  return (
    <>
      <PageHero
        label="About Bamacon"
        lines={['Redefining', <span key="accent"><em className="text-gold">excellence</em> in</span>, 'East African living']}
        description="Through integrity, innovation and an unwavering commitment to quality, we are redefining what a home in Addis Ababa can be."
        image="/images/addis-night.webp"
      />

      <section className="bg-ivory py-28 md:py-44">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <SectionLabel index="01" className="text-ink/70 lg:col-span-3 lg:pt-4">
            Who we are
          </SectionLabel>
          <div className="lg:col-span-9">
            <SplitReveal as="p" className="font-display text-[clamp(2.1rem,4.2vw,4.5rem)] leading-[1.04]">
              We aim to empower individuals and families by delivering personalised real estate solutions with unmatched service.
            </SplitReveal>
            <Reveal stagger={0.12} className="mt-14 grid gap-8 text-lg/relaxed text-ink/70 md:grid-cols-2">
              <p>
                At Bamacon Real Estate, we are redefining excellence in East Africa’s real estate industry through integrity, innovation and an unwavering commitment to quality.
              </p>
              <p>
                With transparency, reliability and trust at our core, we ensure a seamless experience from start to finish — from the first consultation to the day we hand over your keys.
              </p>
            </Reveal>
            <Reveal className="mt-12">
              <ButtonLink to="/contact" variant="dark">
                Schedule a consultation
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      <section className="bg-ink py-28 text-ivory md:py-40">
        <div className="container-luxe">
          <SectionLabel index="02" className="text-ivory/70">
            What drives us
          </SectionLabel>
          <Reveal stagger={0.12} className="mt-16 grid gap-px bg-ivory/12 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <article key={pillar.title} className="bg-ink p-8 md:p-12">
                <span className="font-display text-6xl text-gold">0{index + 1}</span>
                <h3 className="mt-16 font-display text-4xl">{pillar.title}</h3>
                <p className="mt-5 text-ivory/60">{pillar.description}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-28 md:py-44">
        <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionLabel index="03" className="text-ink/70">
              Our story
            </SectionLabel>
            <SplitReveal className="mt-8 font-display text-[clamp(2.8rem,5.2vw,5.5rem)] leading-[0.95]">
              Two decades of building. One standard of quality.
            </SplitReveal>
            <Reveal stagger={0.12} className="mt-10 space-y-5 text-lg/relaxed text-ink/70">
              <p>
                Bamacon Real Estate grew out of Bamacon Engineering — more than twenty years of construction expertise and five years of real estate development, shaping Addis Ababa’s skyline with premium apartments, commercial spaces and world-class amenities.
              </p>
              <p>We pride ourselves on fast project delivery and an unwavering commitment to quality.</p>
            </Reveal>
          </div>
          <ParallaxImage src="/images/projects/alpha-aerial.webp" alt="Aerial view of the completed Alpha tower in Bole" className="aspect-[4/5] rounded-sm lg:col-span-5 lg:col-start-8" />
        </div>
      </section>

      <CeoMessage index="04" />
      <Companies index="05" />

      <section className="bg-sand py-28 md:py-40">
        <div className="container-luxe text-center">
          <span className="font-display text-8xl leading-none text-gold">“</span>
          <SplitReveal as="blockquote" className="mx-auto mt-2 max-w-5xl font-display text-[clamp(2rem,4vw,4rem)] leading-[1.05]">
            {testimonial.quote}
          </SplitReveal>
          <p className="eyebrow mt-10 text-ink/55">— {testimonial.author}</p>
        </div>
      </section>
    </>
  )
}
