import { Link } from 'react-router-dom'
import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'
import { brands } from '../data/content'

const groups: Array<{ title: string; note: string }> = [
  {
    title: 'Technology & imaging',
    note: 'Printing, imaging and computing brands named in the SAI Office portfolio.',
  },
  {
    title: 'Power & infrastructure',
    note: 'Power protection, data centre and solar brands in the published range.',
  },
  {
    title: 'Stationery & supplies',
    note: 'Writing, art, adhesive and own-brand stationery ranges.',
  },
]

const distributorships = [
  { year: '1996', label: 'Epson', detail: 'Distributorship acquired for East Africa.' },
  { year: '2016', label: 'Brother', detail: 'Distributorship acquired for East Africa.' },
  { year: '2019', label: 'Konica Minolta', detail: 'Distributorship acquired for East Africa.' },
  {
    year: 'Published',
    label: 'APC · Crayola · UHU · Blue Edge',
    detail: 'Described by SAI Office as authorised or official East Africa distributors.',
  },
]

export default function Brands() {
  return (
    <>
      <SEO
        title="Brands | SAI Office Kenya"
        description="The technology, power and stationery brands in the SAI Office Kenya portfolio, described as published by the company."
        path="/brands"
      />

      <PageHero
        eyebrow="Brands"
        title="Brands we work with."
        intro="A portfolio built around established international manufacturers, alongside SAI Office’s own Officepoint, Skoolpoint and Veda ranges."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Brands' },
        ]}
        image="/images/tech-circuit-900.webp"
        imageAlt="A close-up of a circuit board"
        caption="Technology, power and supplies"
        meta={['14 brands listed', 'Own ranges included', 'East Africa distribution']}
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2>A range built on long-standing relationships.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose">
              <p>
                SAI Office’s brand portfolio spans printing and imaging, power and infrastructure,
                and stationery. Some relationships date back decades; others are more recent
                additions to the range.
              </p>
              <p>
                The details below are presented as published by SAI Office. This independent concept
                does not imply endorsement, exclusivity or current availability beyond what the
                company itself states.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {groups.map((group, groupIndex) => {
        const groupBrands = brands.filter((brand) => brand.group === group.title)
        return (
          <section
            className={`section${groupIndex % 2 === 0 ? ' section--soft' : ''}`}
            key={group.title}
            aria-labelledby={`brand-group-${groupIndex}`}
          >
            <div className="container">
              <div className="section-head">
                <div className="section-head__meta">
                  <span className="section-index">{String(groupIndex + 1).padStart(2, '0')}</span>
                  <span className="eyebrow">Group</span>
                </div>
                <div className="section-head__title">
                  <h2 id={`brand-group-${groupIndex}`}>{group.title}</h2>
                  <p>{group.note}</p>
                </div>
              </div>

              <div className="logo-wall">
                {groupBrands.map((brand) => (
                  <div
                    className={`logo-cell${brand.scale === 'wide' ? ' logo-cell--wide' : ''}${
                      brand.scale === 'compact' ? ' logo-cell--compact' : ''
                    }`}
                    key={brand.name}
                  >
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      width="140"
                      height="40"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>

              <ul className="brand-notes">
                {groupBrands.map((brand) => (
                  <li key={brand.name}>
                    <strong>{brand.name}</strong>
                    <span>{brand.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )
      })}

      <section className="section" aria-labelledby="distributorships-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">04</span>
              <span className="eyebrow">Timeline</span>
            </div>
            <div className="section-head__title">
              <h2 id="distributorships-heading">Distribution relationships.</h2>
              <p>
                Key dates as published in the SAI Office company timeline and brand pages.
              </p>
            </div>
          </div>

          <div className="timeline">
            {distributorships.map((item) => (
              <div className="timeline__item" key={item.label}>
                <span className="timeline__year">{item.year}</span>
                <h3 style={{ marginTop: 10, fontSize: '1.05rem' }}>{item.label}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="notice" style={{ marginTop: 32 }}>
            <BadgeCheck size={18} aria-hidden="true" />
            <p>
              Brand names and logos are the property of their respective owners. Relationships are
              described only as SAI Office publishes them, and availability of specific products
              should be confirmed with the company.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">Own ranges</p>
              <h2>Officepoint, Skoolpoint and Veda.</h2>
            </div>
            <div>
              <p className="prose">
                Alongside the international brands, SAI Office carries its own stationery ranges.
                Officepoint and Skoolpoint were introduced in 2004; Veda forms part of the broader
                stationery collection. The published catalogues show what each range includes.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
                <Link to="/catalogues" className="btn btn--primary">
                  View catalogues
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/solutions/stationery" className="btn btn--secondary">
                  Stationery solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Looking for a specific brand?"
        text="Tell the team the brand, product type and quantity and they can confirm what is available."
      />
    </>
  )
}
