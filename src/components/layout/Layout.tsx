import { Outlet, useLocation } from 'react-router-dom'
import { Cursor } from './Cursor'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname } = useLocation()

  return (
    <>
      <Header />
      <main key={pathname}>
        <Outlet />
      </main>
      <Footer />
      <Cursor />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[85] opacity-[0.045] mix-blend-overlay" />
    </>
  )
}
