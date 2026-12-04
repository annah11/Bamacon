import { useEffect } from 'react'

const BRAND = 'Bamacon Real Estate'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${BRAND}` : `${BRAND} — Luxury Apartments in Addis Ababa`
  }, [title])
}
