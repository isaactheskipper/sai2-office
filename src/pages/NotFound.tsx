import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SEO } from '../components/SEO'

const links = [
  { label: 'Solutions', to: '/solutions' },
  { label: 'Catalogues', to: '/catalogues' },
  { label: 'Contact', to: '/contact' },
  { label: 'Request a quote', to: '/request-a-quote' },
]

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page not found | SAI Office Kenya"
        description="The page you were looking for could not be found. Explore solutions, catalogues or contact SAI Office Kenya."
        noindex
      />

      <section className="not-found">
        <div className="container container--narrow">
          <p className="not-found__code" aria-hidden="true">
            404
          </p>
          <h1>This page is not on the shelf.</h1>
          <p>
            The link may be out of date or mistyped. Use one of the routes below to get back to the
            range, or contact the team if you were looking for something specific.
          </p>

          <div className="not-found__actions">
            <Link to="/" className="btn btn--primary">
              Back to home
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Contact the team
            </Link>
          </div>

          <ul className="not-found__links">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>
                  {link.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
