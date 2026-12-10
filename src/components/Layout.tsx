import { Suspense, useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="sr-only">Loading page</span>
      <div className="page-loader__brand" aria-hidden="true">
        <img src="/brands/sai-office-logo.png" alt="" width="208" height="63" />
      </div>
    </div>
  )
}

function InitialPreloader() {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return true
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const onLoad = () => setLoaded(true)
    window.addEventListener('load', onLoad, { once: true })

    // Minimum display time so the brand mark registers, but never an obstacle.
    const minTime = setTimeout(() => {
      if (loaded) setShow(false)
    }, 600)

    // Hard cap so the preloader can never block access to the site.
    const hardCap = setTimeout(() => setShow(false), 1500)

    return () => {
      window.removeEventListener('load', onLoad)
      clearTimeout(minTime)
      clearTimeout(hardCap)
    }
  }, [loaded])

  if (!show) return null

  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader__inner">
        <img src="/brands/sai-office-logo.png" alt="" width="208" height="63" />
      </div>
    </div>
  )
}

export function Layout() {
  return (
    <div className="site-shell">
      <InitialPreloader />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
