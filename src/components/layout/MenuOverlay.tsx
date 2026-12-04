import clsx from 'clsx'
import { useLenis } from 'lenis/react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { contact } from '@/data/company'
import { primaryNav, projectPath } from '@/data/navigation'
import { projects } from '@/data/projects'
import { gsap, useGSAP } from '@/lib/gsap'

interface MenuOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const lenis = useLenis()
  const { pathname } = useLocation()
  const [previewIndex, setPreviewIndex] = useState(0)
  const hasLockedScroll = useRef(false)

  useEffect(() => {
    if (!lenis) return
    if (isOpen) {
      lenis.stop()
      hasLockedScroll.current = true
      return
    }
    if (!hasLockedScroll.current) return
    lenis.start()
    hasLockedScroll.current = false
  }, [isOpen, lenis])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  useGSAP(
    () => {
      if (isOpen) {
        gsap
          .timeline()
          .set(rootRef.current, { visibility: 'visible' })
          .fromTo(rootRef.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.inOut' })
          .fromTo('[data-menu-link]', { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.07 }, '-=0.45')
          .fromTo('[data-menu-fade]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.05 }, '<0.2')
        return
      }
      gsap
        .timeline()
        .to(rootRef.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' })
        .set(rootRef.current, { visibility: 'hidden' })
    },
    { dependencies: [isOpen], scope: rootRef },
  )

  return (
    <div
      ref={rootRef}
      id="site-menu"
      className="invisible fixed inset-0 z-40 overflow-y-auto bg-ink text-ivory"
      style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      data-lenis-prevent
    >
      <div className="container-luxe grid min-h-full gap-12 pt-32 pb-12 lg:grid-cols-12 lg:pt-36">
        <nav className="lg:col-span-6" aria-label="Main">
          <ul className="space-y-1">
            {primaryNav.map((item, index) => (
              <li key={item.to} className="overflow-hidden">
                <TransitionLink
                  to={item.to}
                  onClick={onClose}
                  data-menu-link
                  className="group flex items-baseline gap-5 font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.95]"
                >
                  <span className="font-sans text-xs tracking-widest text-ivory/40">0{index + 1}</span>
                  <span className={clsx('transition-[color,font-style] duration-500 group-hover:text-gold group-hover:italic', pathname === item.to && 'italic text-gold')}>
                    {item.label}
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:pl-12">
          <div className="grid gap-10 sm:grid-cols-2">
            <div data-menu-fade>
              <p className="eyebrow mb-5 text-ivory/45">Projects</p>
              <ul className="space-y-2.5">
                {projects.map((project, index) => (
                  <li key={project.slug}>
                    <TransitionLink
                      to={projectPath(project.slug)}
                      onClick={onClose}
                      onPointerEnter={() => setPreviewIndex(index)}
                      className="text-lg text-ivory/75 transition-colors hover:text-gold"
                    >
                      {project.name}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
            <div data-menu-fade className="relative hidden aspect-[4/5] overflow-hidden rounded-sm sm:block">
              {projects.map((project, index) => (
                <img
                  key={project.slug}
                  src={project.cover}
                  alt=""
                  loading="lazy"
                  className={clsx(
                    'absolute inset-0 size-full object-cover transition-[opacity,scale] duration-1000 ease-out-expo',
                    index === previewIndex ? 'scale-100 opacity-100' : 'scale-110 opacity-0',
                  )}
                />
              ))}
            </div>
          </div>

          <div data-menu-fade className="grid gap-6 border-t border-ivory/15 pt-8 text-sm sm:grid-cols-3">
            <a href={`tel:${contact.hotline}`} className="hover:text-gold">
              <span className="eyebrow block text-ivory/45">Hotline</span>
              {contact.hotline}
            </a>
            <a href={`mailto:${contact.email}`} className="break-all hover:text-gold">
              <span className="eyebrow block text-ivory/45">Email</span>
              {contact.email}
            </a>
            <p>
              <span className="eyebrow block text-ivory/45">Office</span>
              {contact.office}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
