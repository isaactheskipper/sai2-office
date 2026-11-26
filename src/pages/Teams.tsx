import { Link } from 'react-router-dom'
import { ArrowUpRight, Boxes, Headset, Truck, Wrench } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'

const teams = [
  {
    icon: Headset,
    title: 'Customer service & sales',
    body: 'The first point of contact for quotations, orders and product questions. The team works with customers to understand the requirement before recommending a route.',
  },
  {
    icon: Wrench,
    title: 'Technical services',
    body: 'Handles installation and configuration for power, networking and CCTV, and coordinates servicing for the equipment SAI Office supplies.',
  },
  {
    icon: Boxes,
    title: 'Warehousing & supply',
    body: 'Supports the published 48-hour delivery commitment from the warehouse on Funzi Road in Nairobi’s Industrial Area.',
  },
  {
    icon: Truck,
    title: 'Regional offices',
    body: 'Teams in Tanzania, Uganda and Rwanda serve their own markets, with contact details published for each office.',
  },
]

export default function Teams() {
  return (
    <>
      <SEO
        title="Our Teams | SAI Office Kenya"
        description="How the SAI Office Kenya teams are organised across customer service, technical services, supply and regional offices."
        path="/teams"
      />

      <PageHero
        eyebrow="Company / Teams"
        title="The people behind the supply."
        intro="SAI Office publishes that it employs over 500 trained staff across its operations. This page describes the functions involved in a typical order, rather than naming individuals."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our teams' },
        ]}
        image="/images/team-meeting-900.webp"
        imageAlt="A team working together around a table in a bright office"
        caption="Illustrative photography"
        meta={['500+ trained staff', 'Four markets', 'One point of contact']}
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">How we work</p>
              <h2>Specialists, connected by one relationship.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose">
              <p>
                A single order can involve several teams: someone to understand the requirement,
                someone to source and supply it, a technical team to install it and a support team
                for afterwards. SAI Office’s structure is designed to keep those conversations
                connected.
              </p>
              <p>
                The company publishes a headcount of more than 500 trained staff across its
                operations. Individual contacts are arranged through the main office rather than
                published here.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="team-functions-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">Functions</span>
            </div>
            <div className="section-head__title">
              <h2 id="team-functions-heading">Four functions in the chain.</h2>
              <p>
                Described by the role each plays in an order, based on the services SAI Office
                publishes.
              </p>
            </div>
          </div>

          <div className="icon-grid">
            {teams.map((team) => {
              const Icon = team.icon
              return (
                <div className="icon-grid__item" key={team.title}>
                  <Icon size={22} aria-hidden="true" />
                  <h3>{team.title}</h3>
                  <p>{team.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="feature-row">
            <figure className="feature-row__media">
              <img
                src="/images/team-collage-900.webp"
                alt="Colleagues collaborating in a modern office"
                width="900"
                height="600"
                loading="lazy"
              />
              <figcaption>Illustrative photography</figcaption>
            </figure>
            <div className="feature-row__copy">
              <p className="eyebrow">Working together</p>
              <h2>One conversation, several specialists.</h2>
              <div className="prose">
                <p>
                  The aim is that a customer does not have to coordinate separate suppliers for the
                  desk, the printer and the power behind it. The same relationship can carry from the
                  first enquiry through to installation and support.
                </p>
                <p>
                  For regional customers, the local office leads the relationship with support from
                  the wider group where needed.
                </p>
              </div>
              <ul className="feature-row__list">
                <li>Customer service and sales</li>
                <li>Technical installation and servicing</li>
                <li>Warehousing and delivery</li>
                <li>Regional office teams</li>
              </ul>
              <Link to="/contact" className="link-arrow">
                Contact the team
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">Please note</p>
              <h2>No individual profiles are published here.</h2>
            </div>
            <div>
              <p className="prose">
                This independent concept does not invent employee names, portraits or job titles.
                The photography on this page is illustrative. To reach a specific person or
                department, contact the main office and the team will direct your enquiry.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
                <Link to="/contact" className="btn btn--primary">
                  Contact SAI Office
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/operations" className="btn btn--secondary">
                  Regional offices
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Need to reach the right team?"
        text="Tell the main office what the enquiry is about and they can connect you with the right people."
      />
    </>
  )
}
