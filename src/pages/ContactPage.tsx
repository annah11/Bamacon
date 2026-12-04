import { Mail, MapPin, Phone, PhoneCall, type LucideIcon } from 'lucide-react'
import { ExternalButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { InquiryForm } from '@/components/sections/InquiryForm'
import { MapEmbed } from '@/components/sections/MapEmbed'
import { PageHero } from '@/components/sections/PageHero'
import { contact } from '@/data/company'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { directionsUrl } from '@/lib/maps'

interface Channel {
  icon: LucideIcon
  label: string
  value: string
  href?: string
  detail?: string
}

const channels: Channel[] = [
  { icon: PhoneCall, label: 'Hotline', value: contact.hotline, href: `tel:${contact.hotline}` },
  { icon: Phone, label: 'Phone', value: contact.phone, href: contact.phoneHref },
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: MapPin, label: 'Office', value: contact.office, detail: contact.officeDetail },
]

export function ContactPage() {
  useDocumentTitle('Contact')

  return (
    <>
      <PageHero
        label="Get in touch"
        lines={['Let’s talk about', <em key="accent" className="text-gold">your next home</em>]}
        description="Our real estate experts are here to help you navigate an ever-changing market — from choosing a location to collecting your keys."
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-luxe grid gap-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel className="text-ink/70">Reach us directly</SectionLabel>
            <Reveal stagger={0.08} className="mt-10 border-b border-ink/15">
              {channels.map(({ icon: Icon, label, value, href, detail }) => {
                const content = (
                  <>
                    <Icon className="mt-1 size-5 text-ink/50" strokeWidth={1.5} />
                    <span>
                      <span className="eyebrow block text-ink/50">{label}</span>
                      <span className="mt-2 block font-display text-3xl break-all transition-colors group-hover:text-navy md:text-4xl">{value}</span>
                      {detail && <span className="mt-1 block text-sm text-ink/55">{detail}</span>}
                    </span>
                  </>
                )
                return href ? (
                  <a key={label} href={href} className="group grid grid-cols-[2rem_1fr] gap-4 border-t border-ink/15 py-7">
                    {content}
                  </a>
                ) : (
                  <div key={label} className="grid grid-cols-[2rem_1fr] gap-4 border-t border-ink/15 py-7">
                    {content}
                  </div>
                )
              })}
            </Reveal>
            <div className="mt-10 rounded-sm bg-ink p-8 text-ivory">
              <p className="font-display text-3xl">Prefer to talk?</p>
              <p className="mt-2 text-sm text-ivory/65">Call our sales team on the hotline for project details, prices and site visits.</p>
              <ExternalButtonLink href={`tel:${contact.hotline}`} className="mt-6">
                {`Call ${contact.hotline}`}
              </ExternalButtonLink>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SectionLabel className="text-ink/70">Leave a message</SectionLabel>
            <h2 className="mt-8 mb-14 font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-none">Tell us what you’re looking for and we’ll be in touch.</h2>
            <InquiryForm />
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-24 md:pb-36">
        <div className="container-luxe">
          <MapEmbed query={contact.mapQuery} title="Map showing the Bamacon Real Estate office" className="aspect-[4/5] sm:aspect-[21/9]" />
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <p className="text-ink/65">
              {contact.office} — {contact.officeDetail}
            </p>
            <ExternalButtonLink href={directionsUrl(contact.mapQuery)} variant="outline-dark">
              Get directions
            </ExternalButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
