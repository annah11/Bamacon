import clsx from 'clsx'
import { useLenis } from 'lenis/react'
import { Phone } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { RollText } from '@/components/ui/RollText'
import { TransitionLink } from '@/components/ui/TransitionLink'
import { contact } from '@/data/company'
import { primaryNav } from '@/data/navigation'
import { gsap } from '@/lib/gsap'
import { MenuOverlay } from './MenuOverlay'

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const isHidden = useRef(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  useLenis(
    ({ scroll, direction }) => {
      setIsScrolled(scroll > 40)
      const shouldHide = direction === 1 && scroll > 240 && !isMenuOpen
      if (shouldHide === isHidden.current) return
      isHidden.current = shouldHide
      gsap.to(headerRef.current, { yPercent: shouldHide ? -140 : 0, duration: 0.8, ease: 'expo.out' })
    },
    [isMenuOpen],
  )

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 pt-3 text-ivory md:pt-4">
        <div className="container-luxe">
          <div
            className={clsx(
              'flex items-center justify-between rounded-full py-2.5 pr-2.5 pl-5 transition-[background-color,box-shadow,backdrop-filter] duration-700',
              isScrolled && !isMenuOpen && 'bg-ink/70 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] backdrop-blur-xl',
            )}
          >
            <TransitionLink to="/" aria-label="Bamacon Real Estate home" onClick={closeMenu}>
              <img src="/images/logo-light.png" alt="Bamacon Real Estate" className="h-8 w-auto md:h-9" />
            </TransitionLink>

            <nav aria-label="Primary" className="hidden items-center gap-9 text-sm font-medium md:flex">
              {primaryNav.slice(1).map((item) => (
                <TransitionLink key={item.to} to={item.to} className="group">
                  <RollText>{item.label}</RollText>
                </TransitionLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${contact.hotline}`}
                className="hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors hover:text-gold lg:flex"
              >
                <Phone className="size-4" strokeWidth={1.75} />
                {contact.hotline}
              </a>
              <button
                type="button"
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-expanded={isMenuOpen}
                aria-controls="site-menu"
                className="group flex items-center gap-3 rounded-full bg-ivory py-2.5 pr-3 pl-5 text-sm font-semibold text-ink transition-colors hover:bg-gold"
              >
                <RollText>{isMenuOpen ? 'Close' : 'Menu'}</RollText>
                <span className="relative block h-2.5 w-5">
                  <span
                    className={clsx(
                      'absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-out-expo',
                      isMenuOpen ? 'top-1/2 rotate-45' : 'top-0',
                    )}
                  />
                  <span
                    className={clsx(
                      'absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-out-expo',
                      isMenuOpen ? 'top-1/2 -rotate-45' : 'bottom-0',
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <MenuOverlay isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  )
}
