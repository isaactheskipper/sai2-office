import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTop } from './ScrollToTop'

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="sr-only">Loading page</span>
      <span className="page-loader__bar" aria-hidden="true" />
    </div>
  )
}

export function Layout() {
  return (
    <div className="site-shell">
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
