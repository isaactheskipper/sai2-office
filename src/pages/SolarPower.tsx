import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Zap } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'

const powerItems = [
  'Uninterruptible power supplies (UPS)',
  'Power inverters',
  'Voltage stabilisers',
  'Installation by the technical team',
]

export default function SolarPower() {
  return (
    <>
      <SEO
        title="Solar & Power Solutions | SAI Office Kenya"
        description="Solar equipment from Blue Edge, plus UPS, inverters and stabilisers with installation support from SAI Office Kenya."
        path="/solutions/solar-power"
      />

      <PageHero
        eyebrow="Solutions / Solar & Power"
        title="Continuity, from the source."
        intro="Solar equipment from Blue Edge, alongside the UPS systems, inverters and stabilisers that keep office technology running when the grid does not."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/solutions' },
          { label: 'Solar & Power Solutions' },
        ]}
        image="/images/solar-field-900.webp"
        imageAlt="Rows of solar panels under a bright sky"
        caption="Solar and power backup"
        meta={['Blue Edge solar', 'UPS, inverters & stabilisers', 'Installation support']}
        actions={
          <Link to="/request-a-quote" className="btn btn--primary">
            Discuss a power requirement
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Energy</p>
              <h2>Power that does not interrupt the workday.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <div className="prose">
                <p>
                  Power interruptions are expensive: lost work, damaged equipment and teams waiting
                  for systems to come back. SAI Office supplies solar equipment and power backup
                  products, with installation support for offices and IT environments.
                </p>
                <p>
                  SAI Office publishes that it is the official Blue Edge distributor for East Africa,
                  and an authorised APC distributor for the region. Eaton is also named among the
                  power and data centre brands in the portfolio.
                </p>
              </div>
              <div className="fact-row">
                <div>
                  <strong>Blue Edge</strong>
                  <span>Official East Africa distributor</span>
                </div>
                <div>
                  <strong>APC</strong>
                  <span>Authorised East Africa distributor</span>
                </div>
                <div>
                  <strong>Installation</strong>
                  <span>UPS, inverters and stabilisers</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="solar-heading">
        <div className="container">
          <article className="feature-row" id="solar">
            <figure className="feature-row__media">
              <img
                src="/images/solar-field-900.webp"
                alt="A field of solar panels arranged in rows"
                width="900"
                height="600"
                loading="lazy"
              />
              <figcaption>Solar equipment</figcaption>
            </figure>
            <div className="feature-row__copy">
              <p className="eyebrow">01 / Solar</p>
              <h2 id="solar-heading">Solar equipment from Blue Edge.</h2>
              <div className="prose">
                <p>
                  Blue Edge is the solar and climate control brand SAI Office distributes across
                  East Africa. The solar range sits alongside the company’s power backup products,
                  giving businesses a route to both generation and continuity.
                </p>
                <p>
                  Requirements vary widely by site. The team can discuss the load, the building and
                  the intended use before recommending a configuration.
                </p>
              </div>
              <ul className="feature-row__list">
                <li>
                  <Check size={15} aria-hidden="true" />
                  Blue Edge solar equipment
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Supply for commercial and institutional sites
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Scoped around the site’s load and layout
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="power-heading">
        <div className="container">
          <article className="feature-row feature-row--reverse" id="power">
            <figure className="feature-row__media">
              <img
                src="/images/official-sai-office-0004-power-632.webp"
                alt="Power backup equipment installed in a technical room"
                width="632"
                height="474"
                loading="lazy"
              />
              <figcaption>Power backup</figcaption>
            </figure>
            <div className="feature-row__copy">
              <p className="eyebrow">02 / Power backup</p>
              <h2 id="power-heading">UPS, inverters and stabilisers.</h2>
              <div className="prose">
                <p>
                  Power backup protects the equipment a business depends on. SAI Office supplies
                  UPS systems, inverters and stabilisers, with installation handled by the
                  technical team.
                </p>
                <p>
                  This connects directly to the IT and data centre range: the same team can look at
                  the power requirement alongside the racks, networking and equipment it supports.
                </p>
              </div>
              <ul className="feature-row__list">
                {powerItems.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/solutions/it-office-automation#data-centre" className="link-arrow">
                IT &amp; data centre solutions
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">03</span>
              <span className="eyebrow">Where it fits</span>
            </div>
            <div className="section-head__title">
              <h2>Power planned with the rest of the room.</h2>
              <p>
                Solar, backup power and cooling are often specified together. SAI Office supplies
                all three, which keeps the conversation in one place.
              </p>
            </div>
          </div>

          <div className="icon-grid">
            <div className="icon-grid__item">
              <Zap size={22} aria-hidden="true" />
              <h3>Offices</h3>
              <p>
                Backup for workstations, servers and communications equipment, sized around the
                load that matters most.
              </p>
            </div>
            <div className="icon-grid__item">
              <Zap size={22} aria-hidden="true" />
              <h3>IT &amp; data rooms</h3>
              <p>
                Power protection for racks and network equipment, coordinated with the data centre
                range.
              </p>
            </div>
            <div className="icon-grid__item">
              <Zap size={22} aria-hidden="true" />
              <h3>Commercial sites</h3>
              <p>
                Solar and power equipment for larger premises, scoped with the technical team around
                the site.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
            <Link to="/solutions/cooling" className="btn btn--secondary">
              Cooling solutions
            </Link>
            <Link to="/solutions/it-office-automation" className="btn btn--secondary">
              IT &amp; office automation
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Planning power for a site?"
        text="Share the equipment, the load and the building, and the team can help scope solar and backup power together."
      />
    </>
  )
}
