import { useLenis } from 'lenis/react'
import { useCallback, useLayoutEffect, useMemo, type PropsWithChildren } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ScrollTrigger } from '@/lib/gsap'
import { TransitionContext } from './transition-context'

export function TransitionProvider({ children }: PropsWithChildren) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const lenis = useLenis()

  const navigateTo = useCallback(
    (to: string) => {
      if (to === pathname) return
      navigate(to)
    },
    [navigate, pathname],
  )

  useLayoutEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true })
    ScrollTrigger.refresh()
  }, [pathname, lenis])

  const completeIntro = useCallback(() => {}, [])
  const value = useMemo(() => ({ isReady: true, navigateTo, completeIntro }), [navigateTo, completeIntro])

  return <TransitionContext.Provider value={value}>{children}</TransitionContext.Provider>
}
