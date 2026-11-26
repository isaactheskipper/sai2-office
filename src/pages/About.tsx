import { Link } from 'react-router-dom'
import { ArrowUpRight, Building2, Check } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'
import { strengths, timeline } from '../data/content'

export default function About() {
  return (
    <>
      <SEO
        title="About SAI Office Kenya | Established 1994"
        description="Sai Office was established in Nairobi in 1994 and is part of the Ramco Group, with operations in Kenya, Uganda, Tanzania and Rwanda."
        path="/about"
      />

      <PageHero
        eyebrow="Company"
        title="A partner in your workplace needs."
        intro="Established in Nairobi in 1994, SAI Office has grown into a regional supplier of stationery, office products and business technology — and today is part of the Ramco Group."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'About SAI Office' },
        ]}
        image="/images/about-city-900.webp"
        imageAlt="The Nairobi city skyline"
        caption="Nairobi, Kenya"
        meta={['Established 1994', 'Part of the Ramco Group', 'Four East African markets']}
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Our story</p>
              <h2>Three decades of supplying the workplace.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <div className="prose">
                <p>
                  Sai Office Supplies was incorporated in Nairobi in 1994. What began as a stationery
                  business grew into a broader supplier of office products and business technology,
                  adding printing and imaging brands, its own stationery ranges and, over time,
                  operations in three neighbouring markets.
                </p>
                <p>
                  In 2018 the company moved its headquarters to The Odyssey in Westlands, where it
                  remains today. SAI Office is now part of the Ramco Group, a family-owned group
                  founded in 1948 with more than 50 companies and over 4,000 employees across East
                  Africa.
                </p>
              </div>
              <div className="fact-row">
                <div>
                  <strong>1994</strong>
                  <span>Incorporated in Nairobi</span>
                </div>
                <div>
                  <strong>2018</strong>
                  <span>Moved to The Odyssey, Westlands</span>
                </div>
                <div>
                  <strong>4</strong>
                  <span>Markets across East Africa</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="timeline-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">Timeline</span>
            </div>
            <div className="section-head__title">
              <h2 id="timeline-heading">Milestones along the way.</h2>
              <p>Key dates as published in the SAI Office company timeline.</p>
            </div>
          </div>

          <div className="timeline">
            {timeline.map((item) => (
              <div className="timeline__item" key={`${item.year}-${item.text}`}>
                <span className="timeline__year">{item.year}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="strengths-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">02</span>
              <span className="eyebrow">What sets it apart</span>
            </div>
            <div className="section-head__title">
              <h2 id="strengths-heading">The way the business works.</h2>
              <p>
                Six characteristics SAI Office publishes about its own operation, summarised here.
              </p>
            </div>
          </div>

          <div className="icon-grid">
            {strengths.map((strength) => (
              <div className="icon-grid__item" key={strength.title}>
                <Check size={20} aria-hidden="true" />
                <h3>{strength.title}</h3>
                <p>{strength.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <div className="partner-panel__logo">
                <Building2 size={34} aria-hidden="true" style={{ color: 'var(--blue)' }} />
              </div>
              <p className="eyebrow">The group</p>
              <h2>Part of the Ramco Group.</h2>
            </div>
            <div>
              <p className="prose">
                Ramco Group was founded in 1948 and is described as a family-owned group with more
                than 50 companies and over 4,000 employees across East Africa. SAI Office operates
                within the group’s Ramco Kora vertical.
              </p>
              <ul className="feature-row__list" style={{ marginTop: 18 }}>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Founded in 1948
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  More than 50 companies
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Over 4,000 employees across East Africa
                </li>
              </ul>
              <div style={{ marginTop: 20 }}>
                <Link to="/operations" className="link-arrow">
                  See where SAI Office operates
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-panel">
            <div>
              <p className="eyebrow">What we do</p>
              <h3>Supply, installation and support.</h3>
              <p>
                SAI Office describes itself as a direct importer, wholesaler and distributor of
                printing, office automation, stationery, IT, climate control and power products.
              </p>
              <div style={{ marginTop: 16 }}>
                <Link to="/solutions" className="link-arrow">
                  Explore solutions
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div>
              <p className="eyebrow">Where we work</p>
              <h3>Kenya, Uganda, Tanzania and Rwanda.</h3>
              <p>
                The company operates from Nairobi with offices in Dar es Salaam, Kampala and Kigali.
                Each office has its own contact details, listed on the operations page.
              </p>
              <div style={{ marginTop: 16 }}>
                <Link to="/operations" className="link-arrow">
                  Operations &amp; offices
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Want to work with SAI Office?"
        text="Start with the requirement — the team can help you find the right solution and the right contact."
      />
    </>
  )
}
