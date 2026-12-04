import clsx from 'clsx'
import { mapEmbedUrl } from '@/lib/maps'

interface MapEmbedProps {
  query: string
  title: string
  className?: string
}

export function MapEmbed({ query, title, className }: MapEmbedProps) {
  return (
    <div className={clsx('relative overflow-hidden rounded-sm bg-sand', className)}>
      <iframe
        title={title}
        src={mapEmbedUrl(query)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full grayscale-[0.85] contrast-[1.05] transition-[filter] duration-700 hover:grayscale-0"
      />
    </div>
  )
}
