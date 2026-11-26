import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Download } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { CatalogueCard } from '../components/CatalogueCard'
import { catalogues } from '../data/content'

const filters = ['All', 'IT & office', 'Stationery', 'Furniture'] as const
type Filter = (typeof filters)[number]

export default function Catalogues() {
  const [filter, setFilter] = useState<Filter>('All')

  const visible = useMemo(
    () => (filter === 'All' ? catalogues : catalogues.filter((item) => item.category === filter)),
    [filter],
  )

  return (
    <>
      <SEO
        title="Catalogues | SAI Office Kenya"
        description="Download the published Officepoint, Veda and furniture catalogues from SAI Office Kenya as PDF files."
        path="/catalogues"
      />

      <PageHero
        eyebrow="Catalogues"
        title="Explore the ranges in detail."
        intro="The published Officepoint, Veda and furniture catalogues, available to view or download as PDF files."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Catalogues' },
        ]}
        image="/images/office-lounge-900.webp"
        imageAlt="A calm office lounge with soft seating and timber walls"
        caption="Published catalogues"
        meta={['5 catalogues', 'PDF format', 'Officepoint · Veda · Furniture']}
      />

      <section className="section">
        <div className="container">
          <div className="catalogue-toolbar">
            <div className="filter-bar" role="group" aria-label="Filter catalogues by category">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="filter-chip"
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                  <span className="filter-chip__count">
                    {item === 'All'
                      ? catalogues.length
                      : catalogues.filter((catalogue) => catalogue.category === item).length}
                  </span>
                </button>
              ))}
            </div>
            <p aria-live="polite" className="catalogue-toolbar__count">
              Showing {visible.length} of {catalogues.length} catalogues
            </p>
          </div>

          {visible.length > 0 ? (
            <div className="catalogue-grid">
              {visible.map((catalogue) => (
                <CatalogueCard key={catalogue.file} catalogue={catalogue} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No catalogues in this category</h3>
              <p>Try another filter to see the available files.</p>
            </div>
          )}

          <div className="catalogue-details">
            {visible.map((catalogue) => (
              <div className="catalogue-detail" key={catalogue.file}>
                <div>
                  <p className="catalogue-detail__meta">
                    {catalogue.category} · PDF · {catalogue.size}
                  </p>
                  <h2>{catalogue.title}</h2>
                  <p>{catalogue.description}</p>
                </div>
                <div className="catalogue-detail__actions">
                  <a
                    href={catalogue.file}
                    className="btn btn--secondary btn--sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open PDF
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <a href={catalogue.file} download className="btn btn--primary btn--sm">
                    <Download size={15} aria-hidden="true" />
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="notice" style={{ marginTop: 40 }}>
            <Download size={18} aria-hidden="true" />
            <p>
              These PDF files are published by SAI Office and hosted here as part of an independent
              redesign concept. Catalogue contents, products and pricing are set by SAI Office and
              may change. Confirm current ranges with the company.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">Need help choosing?</p>
              <h2>Not sure which range fits?</h2>
            </div>
            <div>
              <p className="prose">
                Describe the requirement and the team can point you to the right catalogue, or
                prepare a quotation for the items you have in mind.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
                <Link to="/request-a-quote" className="btn btn--primary">
                  Request a quote
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn--secondary">
                  Contact the team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Found what you need?"
        text="Send the catalogue name and the items you are interested in, and the team can prepare a quotation."
      />
    </>
  )
}
