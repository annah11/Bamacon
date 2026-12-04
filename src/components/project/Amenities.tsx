import { Reveal } from '@/components/ui/Reveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { amenities } from '@/data/company'

interface AmenitiesProps {
  index: string
}

export function Amenities({ index }: AmenitiesProps) {
  return (
    <section className="bg-ink py-28 text-ivory md:py-40">
      <div className="container-luxe">
        <SectionLabel index={index} className="text-ivory/70">
          Features & amenities
        </SectionLabel>
        <SplitReveal className="mt-8 max-w-4xl font-display text-[clamp(2.8rem,6vw,6.5rem)] leading-[0.92]">
          Everything considered, so you don’t have to.
        </SplitReveal>

        <Reveal stagger={0.06} className="mt-16 grid border-t border-l border-ivory/12 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map(({ icon: Icon, title, description }) => (
            <div key={title} className="group border-r border-b border-ivory/12 p-8 transition-colors duration-700 hover:bg-night md:p-10">
              <Icon className="size-8 text-gold transition-transform duration-700 ease-out-expo group-hover:-translate-y-1" strokeWidth={1.25} />
              <h3 className="mt-10 font-display text-3xl">{title}</h3>
              <p className="mt-3 text-sm text-ivory/55">{description}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
