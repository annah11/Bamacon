import { createContext } from 'react'

export interface TransitionContextValue {
  isReady: boolean
  navigateTo: (to: string) => void
  completeIntro: () => void
}

export const TransitionContext = createContext<TransitionContextValue | null>(null)
