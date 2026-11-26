import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import { site } from '../data/site'

type CTASectionProps = {
  title?: string
  text?: string
}

export function CTASection({
  title = "Let's equip your next move.",
  text = 'Tell us what your business needs and our team can help you explore the right solution.',
}: CTASectionProps) {
  return (
    <section className="page-cta">
      <div className="container">
        <div className="cta-panel">
          <div className="cta-panel__inner">
            <div>
              <p className="eyebrow">Next step</p>
              <h2>{title}</h2>
              <p>{text}</p>
              <div className="cta-panel__contact">
                <a href={site.phoneHref}>
                  <Phone size={14} aria-hidden="true" style={{ display: 'inline', marginRight: 8 }} />
                  {site.phone}
                </a>
                <a href={site.emailHref}>{site.email}</a>
              </div>
            </div>
            <div className="cta-panel__actions">
              <Link to="/request-a-quote" className="btn btn--light">
                Request a quote
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn--ghost-light">
                Contact our team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
