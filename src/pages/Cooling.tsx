import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Snowflake } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'

const range = [
  {
    title: 'Air conditioners',
    body: 'Wall-mounted and split units for offices, meeting rooms and smaller commercial spaces.',
  },
  {
    title: 'Commercial outdoor units',
    body: 'Outdoor condenser units for larger premises and multi-room installations.',
  },
  {
    title: 'Cassette systems',
    body: 'Ceiling cassette units that distribute air evenly across open-plan and commercial rooms.',
  },
  {
    title: 'Heating',
    body: 'Heating equipment for spaces that need temperature control in cooler conditions.',
  },
]

export default function Cooling() {
  return (
    <>
      <SEO
        title="Cooling Solutions | SAI Office Kenya"
        description="Air conditioners, commercial outdoor units and cassette systems from Blue Edge, available to buy or lease through SAI Office Kenya."
        path="/solutions/cooling"
      />

      <PageHero
        eyebrow="Solutions / Cooling"
        title="Comfort for commercial spaces."
        intro="Air conditioners, commercial outdoor units and cassette systems from Blue Edge — available to buy or lease through Office Technologies Limited."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/solutions' },
          { label: 'Cooling Solutions' },
        ]}
        image="/images/official-sai-climate-control-0001-cooling-632.webp"
        imageAlt="A wall-mounted air conditioner in a calm, bright room"
        caption="Cooling and climate control"
        meta={['Blue Edge', 'Air conditioners & cassettes', 'Buy or lease']}
        actions={
          <Link to="/request-a-quote" className="btn btn--primary">
            Discuss cooling
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Climate</p>
              <h2>The right temperature, room by room.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose">
              <p>
                Cooling is part of how a workspace feels and how well it functions. SAI Office
                supplies climate control equipment from Blue Edge, the brand it distributes across
                East Africa, for offices and commercial premises.
              </p>
              <p>
                The range covers wall-mounted air conditioners, commercial outdoor units and
                cassette systems, with heating equipment also available. Cooling can be purchased
                outright or leased through Office Technologies Limited.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="cooling-range-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">The range</span>
            </div>
            <div className="section-head__title">
              <h2 id="cooling-range-heading">Four parts of the range.</h2>
              <p>Equipment described by type, with the final specification agreed with the team.</p>
            </div>
          </div>

          <div className="icon-grid">
            {range.map((item) => (
              <div className="icon-grid__item" key={item.title}>
                <Snowflake size={22} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="feature-row">
            <figure className="feature-row__media">
              <img
                src="/images/cooling-office-900.webp"
                alt="A bright office interior with climate control"
                width="900"
                height="600"
                loading="lazy"
              />
              <figcaption>Commercial cooling</figcaption>
            </figure>
            <div className="feature-row__copy">
              <p className="eyebrow">02 / Buy or lease</p>
              <h2>Two ways to cool a space.</h2>
              <div className="prose">
                <p>
                  Some businesses prefer to buy cooling equipment outright; others would rather
                  spread the cost. SAI Office offers both, with leasing handled through Office
                  Technologies Limited.
                </p>
                <p>
                  The right route depends on the size of the installation, the length of the
                  commitment and how the business prefers to manage capital.
                </p>
              </div>
              <ul className="feature-row__list">
                <li>
                  <Check size={15} aria-hidden="true" />
                  Purchase for long-term installations
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Leasing through Office Technologies Limited
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Installation coordinated by the technical team
                </li>
              </ul>
              <Link to="/solutions/leasing" className="link-arrow">
                Explore equipment leasing
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">Blue Edge</p>
              <h2>Climate control and solar, one brand.</h2>
            </div>
            <div>
              <p className="prose">
                SAI Office publishes that it is the official Blue Edge distributor for East Africa.
                The brand covers both cooling and solar equipment, so a site’s climate and power
                requirements can be considered together.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
                <Link to="/solutions/solar-power" className="btn btn--primary">
                  Solar &amp; power
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/brands" className="btn btn--secondary">
                  See the brands
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Cooling a new or existing space?"
        text="Tell the team the rooms, the size and whether you would rather buy or lease, and they can help scope the next step."
      />
    </>
  )
}
