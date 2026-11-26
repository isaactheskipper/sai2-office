import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Headset, Wrench } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'
import { services } from '../data/content'

const support = [
  'Power installation — UPS, inverters and stabilisers',
  'Network installation and configuration',
  'CCTV installation',
  'Maintenance for supplied equipment',
  'Servicing through Proserve, the official servicing partner',
]

export default function Services() {
  return (
    <>
      <SEO
        title="Services & Technical Support | SAI Office Kenya"
        description="Power installation, networking, CCTV, maintenance and equipment servicing from SAI Office Kenya, with servicing through Proserve."
        path="/services"
      />

      <PageHero
        eyebrow="Services"
        title="Support beyond the supply."
        intro="Installation, configuration and maintenance for the equipment you buy or lease — handled by the same team that supplies it."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
        image="/images/official-sai-office-0002-services-2-632.webp"
        imageAlt="A technician servicing equipment in a workshop"
        caption="Technical services"
        meta={['Installation', 'Maintenance', 'Proserve servicing']}
        actions={
          <Link to="/contact" className="btn btn--primary">
            Talk to the team
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Services</p>
              <h2>The relationship does not end at delivery.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose">
              <p>
                Equipment is only useful when it works. SAI Office provides installation,
                configuration and maintenance for the technology it supplies, so the equipment and
                the support come from one place.
              </p>
              <p>
                Servicing is handled through Proserve, which SAI Office names as its official
                servicing partner. The team can advise on the right support route for the equipment
                you have.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="services-list-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">What we support</span>
            </div>
            <div className="section-head__title">
              <h2 id="services-list-heading">Six service areas.</h2>
              <p>
                Each service links to the solution area it belongs to, so you can see the equipment
                alongside the support.
              </p>
            </div>
          </div>

          <div className="service-rows">
            {services.map((service) => (
              <Link className="service-row" to={service.link} key={service.title}>
                <span className="service-row__index">{service.index}</span>
                <h3>{service.title}</h3>
                <p>{service.body}</p>
                <span className="service-row__arrow" aria-hidden="true">
                  <ArrowRight size={17} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-panel">
            <div>
              <p className="eyebrow">Installation</p>
              <h3>Equipment installed properly.</h3>
              <p>
                Power, networking and CCTV installation are handled by the technical team, with the
                work coordinated alongside the equipment supply.
              </p>
              <ul>
                <li>
                  <Check size={15} aria-hidden="true" />
                  UPS, inverter and stabiliser installation
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Network installation and configuration
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  CCTV installation
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Servicing</p>
              <h3>Proserve, the official servicing partner.</h3>
              <p>
                Proserve is named by SAI Office as its official servicing partner, covering the
                equipment the company supplies. The team can confirm the right support arrangement
                for your equipment.
              </p>
              <ul>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Maintenance for supplied equipment
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Servicing through Proserve
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  A single point of contact
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="support-heading">
        <div className="container">
          <div className="tech-grid">
            <div className="tech-copy">
              <p className="eyebrow">Support</p>
              <h2 id="support-heading">What the technical team covers.</h2>
              <p className="lead">
                A practical summary of the support published by SAI Office. For a specific piece of
                equipment, ask the team directly.
              </p>
              <ul className="tech-list">
                {support.map((item) => (
                  <li key={item}>
                    <span style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <Check size={16} aria-hidden="true" style={{ marginTop: 3 }} />
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn--light">
                Request support
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="tech-media">
              <figure className="tech-media__main">
                <img
                  src="/images/network-detail-900.webp"
                  alt="Network cables connected to a patch panel"
                  width="900"
                  height="563"
                  loading="lazy"
                />
              </figure>
              <div className="tech-media__sub">
                <img
                  src="/images/official-sai-office-0006-network-cabinets-632.webp"
                  alt="A network cabinet with organised cabling"
                  width="632"
                  height="632"
                  loading="lazy"
                />
                <p>
                  <strong>On site</strong>
                  Installation and configuration work is coordinated with the equipment supply, so
                  nothing is left waiting on a separate contractor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">02</span>
              <span className="eyebrow">Working together</span>
            </div>
            <div className="section-head__title">
              <h2>One conversation, start to finish.</h2>
              <p>
                Whether you are buying, leasing or maintaining equipment, the aim is to keep the
                technical conversation in one place.
              </p>
            </div>
          </div>

          <div className="icon-grid">
            <div className="icon-grid__item">
              <Wrench size={22} aria-hidden="true" />
              <h3>Installation</h3>
              <p>
                Equipment is installed and configured by the technical team, with the site and the
                equipment considered together.
              </p>
            </div>
            <div className="icon-grid__item">
              <Headset size={22} aria-hidden="true" />
              <h3>Support</h3>
              <p>
                When something needs attention, the team can advise on maintenance or arrange
                servicing through Proserve.
              </p>
            </div>
            <div className="icon-grid__item">
              <ArrowUpRight size={22} aria-hidden="true" />
              <h3>Leasing</h3>
              <p>
                Equipment leasing through Office Technologies Limited, with the support conversation
                continuing alongside it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Need installation or support?"
        text="Describe the equipment and the site, and the team can advise on the right service route."
      />
    </>
  )
}
