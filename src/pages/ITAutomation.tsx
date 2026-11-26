import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'
import { brands } from '../data/content'

const categories = [
  {
    id: 'printing-imaging',
    title: 'Printing & imaging hardware',
    body: 'Printers, multifunction devices and imaging equipment from established international brands.',
  },
  {
    id: 'audio-visual',
    title: 'Audio-visual',
    body: 'Screens, speakers and presentation equipment for boardrooms and corporate spaces.',
  },
  {
    id: 'networking-security',
    title: 'Networking & security',
    body: 'Network infrastructure, installation and CCTV for business premises.',
  },
  {
    id: 'data-centre',
    title: 'IT & data centre',
    body: 'Racks, power and infrastructure for the systems your business depends on.',
  },
  {
    id: 'power-backup',
    title: 'Power backup',
    body: 'UPS, inverters and stabilisers to support continuity.',
  },
  {
    id: 'office-automation',
    title: 'Office automation',
    body: 'Systems that collect, process, store and transmit documents and communication.',
  },
]

const itBrands = ['Konica Minolta', 'HP', 'Brother', 'Epson', 'Canon', 'APC', 'Eaton']

export default function ITAutomation() {
  const brandLogos = brands.filter((brand) => itBrands.includes(brand.name))

  return (
    <>
      <SEO
        title="IT & Office Automation | SAI Office Kenya"
        description="Printing and imaging, audio-visual, networking and security, data centre, power backup and office automation from SAI Office Kenya."
        path="/solutions/it-office-automation"
      />

      <PageHero
        eyebrow="Solutions / IT & Office Automation"
        title="Technology that keeps work moving."
        intro="Printing, networking, data centre infrastructure and the power behind them — specified for the way your teams work and supported after delivery."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/solutions' },
          { label: 'IT & Office Automation' },
        ]}
        image="/images/official-sai-office-0003-printing-imaging-hardware-devices-632.webp"
        imageAlt="A printer and laptop set up on a desk"
        caption="Printing, imaging and office technology"
        meta={['Printing & imaging', 'Networking & security', 'Data centre & power']}
        actions={
          <Link to="/request-a-quote" className="btn btn--primary">
            Discuss a requirement
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">The technology layer</p>
              <h2>The technology layer of a working office.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <div className="prose">
                <p>
                  SAI Office supplies the computing, printing and infrastructure equipment that
                  routine business operations depend on. The range covers everything from the
                  printer on a desk to the network and power systems in the room behind it.
                </p>
                <p>
                  Equipment is sourced from established international brands, with installation and
                  support available for networking, power and security systems.
                </p>
              </div>
              <div className="fact-row">
                <div>
                  <strong>Brands</strong>
                  <span>Established international manufacturers</span>
                </div>
                <div>
                  <strong>Installation</strong>
                  <span>Networking, power and CCTV</span>
                </div>
                <div>
                  <strong>Support</strong>
                  <span>Servicing through Proserve</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="it-range-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">The range</span>
            </div>
            <div className="section-head__title">
              <h2 id="it-range-heading">Six areas of office technology.</h2>
              <p>Jump to the area closest to your requirement.</p>
            </div>
          </div>

          <ul className="category-index">
            {categories.map((category, index) => (
              <li key={category.id}>
                <a href={`#${category.id}`}>
                  <span className="category-index__num">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{category.title}</h3>
                  <p>{category.body}</p>
                  <span className="category-index__arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="feature-row" id="printing-imaging">
            <figure className="feature-row__media feature-row__media--portrait">
              <img
                src="/images/official-sai-office-0003-printing-imaging-hardware-devices-632.webp"
                alt="A multifunction printer beside a laptop"
                width="632"
                height="750"
                loading="lazy"
              />
              <figcaption>Printing &amp; imaging</figcaption>
            </figure>
            <div className="feature-row__copy">
              <p className="eyebrow">01 / Printing &amp; imaging</p>
              <h2>Printing &amp; imaging hardware.</h2>
              <div className="prose">
                <p>
                  SAI Office describes itself as a major dealer of international printing and
                  imaging brands, offering a broad range of printers and devices for routine
                  business output.
                </p>
                <p>
                  The brand portfolio published by the company includes Konica Minolta, HP, Brother,
                  Epson and Canon.
                </p>
              </div>
              <ul className="feature-row__list">
                <li>
                  <Check size={15} aria-hidden="true" />
                  Printers and multifunction devices
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Imaging and production print equipment
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Leasing options through Office Technologies Limited
                </li>
              </ul>
              <Link to="/solutions/leasing" className="link-arrow">
                Explore equipment leasing
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="feature-row feature-row--reverse" id="audio-visual">
            <figure className="feature-row__media feature-row__media--portrait">
              <img
                src="/images/official-sai-office-0015-audio-visuals-632.webp"
                alt="A conference room with a projector screen and ceiling speakers"
                width="632"
                height="750"
                loading="lazy"
              />
              <figcaption>Audio-visual</figcaption>
            </figure>
            <div className="feature-row__copy">
              <p className="eyebrow">02 / Audio-visual</p>
              <h2>Audio-visual for corporate spaces.</h2>
              <div className="prose">
                <p>
                  Screens, speakers and presentation equipment for boardrooms, meeting rooms and
                  larger corporate environments. SAI Office supplies audio-visual equipment for
                  business meetings and announcement systems.
                </p>
                <p>
                  The requirement can be scoped around the room: a single meeting space, a
                  reception area or a wider installation.
                </p>
              </div>
              <ul className="feature-row__list">
                <li>
                  <Check size={15} aria-hidden="true" />
                  Boardroom and meeting-room equipment
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Screens, speakers and presentation systems
                </li>
              </ul>
            </div>
          </article>

          <article className="feature-row" id="networking-security">
            <figure className="feature-row__media">
              <img
                src="/images/network-detail-900.webp"
                alt="Close-up of network cables connected to a patch panel"
                width="900"
                height="675"
                loading="lazy"
              />
              <figcaption>Networking &amp; security</figcaption>
            </figure>
            <div className="feature-row__copy">
              <p className="eyebrow">03 / Networking &amp; security</p>
              <h2>Networks that hold up. Security that keeps up.</h2>
              <div className="prose">
                <p>
                  SAI Office supplies networking and security solutions for business premises,
                  alongside installation and configuration services. The offer includes network
                  infrastructure and CCTV installation.
                </p>
                <p>
                  For organisations that need a single point of coordination, the same team can
                  handle the equipment and the installation conversation.
                </p>
              </div>
              <ul className="feature-row__list">
                <li>
                  <Check size={15} aria-hidden="true" />
                  Network installation and configuration
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  CCTV installation
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Structured cabling and network cabinets
                </li>
              </ul>
              <Link to="/services" className="link-arrow">
                See technical services
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="feature-row feature-row--reverse" id="data-centre">
            <figure className="feature-row__media">
              <img
                src="/images/server-room-900.webp"
                alt="Rows of server racks in a data centre"
                width="900"
                height="563"
                loading="lazy"
              />
              <figcaption>IT &amp; data centre</figcaption>
            </figure>
            <div className="feature-row__copy">
              <p className="eyebrow">04 / IT &amp; data centre</p>
              <h2>Infrastructure behind the systems.</h2>
              <div className="prose">
                <p>
                  Racks, network equipment and power infrastructure for the systems a business runs
                  on. SAI Office supplies data centre solutions and names APC and Eaton among the
                  brands it deals with.
                </p>
                <p>
                  SAI Office also publishes that it is an authorised APC distributor for the East
                  African region.
                </p>
              </div>
              <ul className="feature-row__list">
                <li>
                  <Check size={15} aria-hidden="true" />
                  Network and hosting infrastructure
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  APC and Eaton power equipment
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Installation of UPS, inverters and stabilisers
                </li>
              </ul>
              <Link to="/solutions/solar-power#power" className="link-arrow">
                Explore power solutions
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="power-automation-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">02</span>
              <span className="eyebrow">Also in the range</span>
            </div>
            <div className="section-head__title">
              <h2 id="power-automation-heading">Power and document workflow.</h2>
            </div>
          </div>

          <div className="split-panel">
            <div id="power-backup">
              <p className="eyebrow">05 / Power backup</p>
              <h3>Keep the workday uninterrupted.</h3>
              <p>
                Power inverters, UPS systems and stabilisers, with installation support. SAI Office
                publishes that it is an authorised APC distributor for East Africa.
              </p>
              <ul>
                <li>
                  <Check size={15} aria-hidden="true" />
                  UPS and inverter supply
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Stabilisers for sensitive equipment
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Installation by the technical team
                </li>
              </ul>
              <Link to="/solutions/solar-power#power" className="link-arrow">
                Solar &amp; power solutions
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div id="office-automation">
              <p className="eyebrow">06 / Office automation</p>
              <h3>Documents that move with the business.</h3>
              <p>
                Office automation systems that collect, process, store and transmit documents and
                other forms of communication across the work environment.
              </p>
              <ul>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Document workflow systems
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Printing and imaging integration
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Support through the technical team
                </li>
              </ul>
              <Link to="/request-a-quote" className="link-arrow">
                Discuss your workflow
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="it-brands-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">03</span>
              <span className="eyebrow">Brands</span>
            </div>
            <div className="section-head__title">
              <h2 id="it-brands-heading">Brands in the portfolio.</h2>
              <p>
                Relationships are described as published by SAI Office. Availability of specific
                models should be confirmed with the team.
              </p>
            </div>
            <div className="section-head__action">
              <Link to="/brands" className="link-arrow">
                All brands
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="brand-strip">
            {brandLogos.map((brand) => (
              <img
                key={brand.name}
                src={brand.logo}
                alt={`${brand.name} logo`}
                width="140"
                height="40"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">Catalogue</p>
              <h2>Officepoint IT Accessories.</h2>
            </div>
            <div>
              <p className="prose">
                Browse the published Officepoint IT accessories catalogue for the computing
                essentials and accessories in the range.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
                <a
                  href="/catalogues/officepoint-it-accessories.pdf"
                  className="btn btn--primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View catalogue
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <Link to="/catalogues" className="btn btn--secondary">
                  All catalogues
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Tell us what the technology needs to do."
        text="Share the equipment, network or power requirement and the team can help you scope the right configuration."
      />
    </>
  )
}
