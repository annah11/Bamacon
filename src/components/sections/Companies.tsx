import { ExpandCard } from '@/components/ui/ExpandCard'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { companies } from '@/data/company'

interface CompaniesProps {
  index?: string
}

export function Companies({ index }: CompaniesProps) {
  return (
    <section className="overflow-x-clip bg-ivory text-ink">
      <div className="container-luxe py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel index={index} className="justify-center">
            The Bamacon group
          </SectionLabel>
          <h2 className="mt-5 font-display text-[clamp(2.15rem,5.5vw,4.6rem)] leading-[0.96] tracking-[-0.03em]">
            From foundation to finishing.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[0.98rem] leading-relaxed text-ink/65 sm:text-base">
            Seven sister companies cover every stage of the build — so quality is controlled from the first pile to the final fitting.
          </p>
        </div>

        <ul className="mt-12 grid list-none items-start gap-x-5 gap-y-8 p-0 pt-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company, itemIndex) => (
            <li key={company.name}>
              <ExpandCard
                index={String(itemIndex + 1).padStart(2, '0')}
                title={company.name}
                kicker={company.focus}
                description={company.description}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
