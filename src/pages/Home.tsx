import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { SEO } from '../components/SEO'
import { Reveal } from '../components/Reveal'
import { SectionHead } from '../components/SectionHead'
import { SolutionCard } from '../components/SolutionCard'
import { CatalogueCard } from '../components/CatalogueCard'
import { CTASection } from '../components/CTASection'
import { brands, catalogues, capabilities, services, solutions } from '../data/content'

const techLinks = [
  { label: 'Printing & imaging', to: '/solutions/it-office-automation#printing-imaging' },
  { label: 'Audio-visual', to: '/solutions/it-office-automation#audio-visual' },
  { label: 'Networking & security', to: '/solutions/it-office-automation#networking-security' },
  { label: 'IT & data centre', to: '/solutions/it-office-automation#data-centre' },
  { label: 'Power backup', to: '/solutions/solar-power#power' },
  { label: 'Office automation', to: '/solutions/it-office-automation#office-automation' },
]

const furnitureLinks = [
  { label: 'Desking solutions', to: '/solutions/office-furniture#desking' },
  { label: 'Chair solutions', to: '/solutions/office-furniture#seating' },
  { label: 'Filing & storage', to: '/solutions/office-furniture#filing' },
]

export default function Home() {
  const featuredBrands = brands.filter((brand) => brand.featured)

  return (
    <>
      <SEO
        title="SAI Office Kenya — Business, Workplace & Technology Solutions"
        description="SAI Office Kenya supplies IT and office automation, stationery, office furniture, solar and power, cooling solutions and equipment leasing. Established in Nairobi in 1994."
        path="/"
      />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Business &amp; workplace solutions</p>
            <h1>
              Everything your business needs. <span className="hero__accent">One partner.</span>
            </h1>
            <p className="lead">
              Technology, office essentials and workplace solutions that help businesses move
              forward.
            </p>

            <div className="hero-actions">
              <Link to="/solutions" className="btn btn--primary">
                Explore our solutions
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn--secondary">
                Talk to our team
              </Link>
            </div>

            <ul className="hero-proof">
              <li>
                <Check size={14} aria-hidden="true" />
                Established 1994
              </li>
              <li>
                <Check size={14} aria-hidden="true" />
                Nairobi &amp; East Africa
              </li>
              <li>
                <Check size={14} aria-hidden="true" />
                Part of the Ramco Group
              </li>
            </ul>
          </div>

          <div className="hero-media">
            <figure className="hero-frame">
              <span className="hero-tag">SAI Office / Kenya</span>
              <span className="img-frame">
                <img
                  src="/images/hero-workspace-840.webp"
                  srcSet="/images/hero-workspace-560.webp 560w, /images/hero-workspace-840.webp 840w, /images/hero-workspace-1120.webp 1120w"
                  sizes="(max-width: 1023px) 92vw, 46vw"
                  width="1120"
                  height="1400"
                  alt="A glass-walled meeting room with a long table in a modern office"
                  loading="eager"
                  fetchPriority="high"
                />
              </span>
              <div className="hero-figure__stat">
                <strong>48 hrs</strong>
                <span>Delivery on orders, as published</span>
              </div>
            </figure>
            <div className="hero-caption">
              <span>Workplace solutions</span>
              <span>Nairobi, Kenya</span>
            </div>
          </div>
        </div>
      </section>

      <section className="capabilities" aria-label="SAI Office at a glance">
        <div className="container">
          <div className="capability-grid">
            {capabilities.map((item) => (
              <div className="capability" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section solutions-section" aria-labelledby="solutions-heading">
        <div className="container">
          <Reveal>
            <SectionHead
              index="01"
              eyebrow="Solutions"
              title="Solutions for the way you work."
              intro="Six connected areas, one point of contact. From the technology on the desk to the chair you sit in and the power behind it."
              id="solutions-heading"
              action={
                <Link to="/solutions" className="link-arrow">
                  View all solutions
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="solutions-grid">
            {solutions.map((solution) => (
              <SolutionCard key={solution.slug} solution={solution} />
            ))}
          </div>

          <div className="solutions-foot">
            <p>
              Buying for one office or equipping a whole floor? Start with the category closest to
              your need — the team can connect the rest.
            </p>
            <Link to="/request-a-quote" className="link-arrow">
              Request a quote
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--navy tech-section" aria-labelledby="technology-heading">
        <div className="container tech-grid">
          <div className="tech-copy">
            <p className="eyebrow">02 / Technology</p>
            <h2 id="technology-heading">Technology that keeps your business moving.</h2>
            <p className="lead">
              Printing and imaging, audio-visual, networking and security, data centre
              infrastructure, power backup and office automation — supplied and supported for the
              way your teams actually work.
            </p>

            <ul className="tech-list">
              {techLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <Link to="/solutions/it-office-automation" className="btn btn--light">
              Explore IT &amp; office automation
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="tech-media">
            <figure className="tech-media__main">
              <span className="img-frame">
                <img
                  src="/images/server-room-900.webp"
                  srcSet="/images/server-room-600.webp 600w, /images/server-room-900.webp 900w, /images/server-room-1200.webp 1200w"
                  sizes="(max-width: 1023px) 92vw, 46vw"
                  width="1200"
                  height="750"
                  alt="Rows of server racks in a dimly lit data centre"
                  loading="lazy"
                />
              </span>
            </figure>
            <div className="tech-media__sub">
              <img
                src="/images/tech-circuit-600.webp"
                width="600"
                height="337"
                alt="Close-up of a circuit board"
                loading="lazy"
              />
              <p>
                <strong>Infrastructure</strong>
                Networking, data centre and power — with installation support from the SAI Office
                technical team.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section workspace-section" aria-labelledby="workspace-heading">
        <div className="container workspace-grid">
          <div className="workspace-copy">
            <p className="eyebrow">03 / Workplace</p>
            <h2 id="workspace-heading">Build a workspace that works better.</h2>
            <p className="lead">
              Desking, seating and storage for executive offices, reception areas and the teams in
              between. Practical furniture, specified around the room it needs to fill.
            </p>

            <div className="workspace-cats">
              {furnitureLinks.map((item) => (
                <Link key={item.label} to={item.to}>
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>

            <Link to="/solutions/office-furniture" className="link-arrow">
              Explore office furniture
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <figure className="workspace-media">
            <span className="img-frame">
              <img
                src="/images/office-lounge-900.webp"
                srcSet="/images/office-lounge-600.webp 600w, /images/office-lounge-900.webp 900w, /images/office-lounge-1200.webp 1200w"
                sizes="(max-width: 1023px) 92vw, 54vw"
                width="1200"
                height="800"
                alt="A calm office lounge with soft seating, timber walls and a floor lamp"
                loading="lazy"
              />
            </span>
            <figcaption>Desking, seating and storage for modern offices</figcaption>
          </figure>
        </div>
      </section>

      <section className="section catalogues-section" aria-labelledby="catalogues-heading">
        <div className="container">
          <Reveal>
            <SectionHead
              index="04"
              eyebrow="Catalogues"
              title="Explore our catalogues."
              intro="Browse the published Officepoint, Veda and furniture ranges before you speak to the team."
              id="catalogues-heading"
              action={
                <Link to="/catalogues" className="link-arrow">
                  All catalogues
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="catalogue-grid">
            {catalogues.map((catalogue) => (
              <CatalogueCard key={catalogue.file} catalogue={catalogue} />
            ))}
          </div>

          <div className="catalogue-foot">
            <p>
              Catalogue files are published by SAI Office and hosted here as part of this concept.
            </p>
            <Link to="/catalogues" className="link-arrow">
              Browse and download
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section brands-section" aria-labelledby="brands-heading">
        <div className="container">
          <div className="brands-head">
            <div>
              <p className="eyebrow">05 / Brands</p>
              <h2 id="brands-heading">Brands we work with.</h2>
            </div>
            <p>
              A technology and supplies portfolio built around established international brands,
              alongside SAI Office’s own Officepoint and Veda ranges.
            </p>
          </div>

          <div className="logo-wall">
            {featuredBrands.map((brand) => (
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

          <div className="brands-foot">
            <p>
              Brand relationships are described as published by SAI Office. This independent
              concept does not imply endorsement or exclusivity.
            </p>
            <Link to="/brands" className="link-arrow">
              See all brands
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section services-section" aria-labelledby="services-heading">
        <div className="container services-grid">
          <div className="services-aside">
            <p className="eyebrow">06 / Services</p>
            <h2 id="services-heading">Support beyond the supply.</h2>
            <p className="lead">
              Installation, configuration and maintenance for the equipment you buy or lease. When
              something needs attention, the team is part of the same conversation.
            </p>

            <figure className="services-aside__media">
              <img
                src="/images/official-sai-office-0002-services-2-632.webp"
                width="632"
                height="750"
                alt="A technician servicing equipment in a workshop"
                loading="lazy"
              />
              <figcaption>Technical services</figcaption>
            </figure>

            <Link to="/services" className="link-arrow">
              Explore services
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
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

      <section className="section about-section" aria-labelledby="about-heading">
        <div className="container about-grid">
          <div className="about-copy">
            <p className="eyebrow">07 / Company</p>
            <h2 id="about-heading">A partner in your workplace needs.</h2>
            <p className="lead">
              Sai Office was established in Nairobi in 1994 and has grown into a regional supplier
              of stationery, office products and business technology. Today it is part of the Ramco
              Group, with operations in four East African markets.
            </p>

            <div className="about-stats">
              <div className="about-stat">
                <strong>1994</strong>
                <span>Established in Nairobi</span>
              </div>
              <div className="about-stat">
                <strong>50+</strong>
                <span>Companies in the Ramco Group</span>
              </div>
              <div className="about-stat">
                <strong>500+</strong>
                <span>Trained staff, as published</span>
              </div>
              <div className="about-stat">
                <strong>4</strong>
                <span>Markets across East Africa</span>
              </div>
            </div>

            <Link to="/about" className="link-arrow">
              Discover SAI Office
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <figure className="about-media">
            <span className="img-frame">
              <img
                src="/images/about-city-900.webp"
                srcSet="/images/about-city-600.webp 600w, /images/about-city-900.webp 900w, /images/about-city-1400.webp 1400w"
                sizes="(max-width: 1023px) 92vw, 48vw"
                width="1400"
                height="613"
                alt="The Nairobi city skyline"
                loading="lazy"
              />
            </span>
            <figcaption>Nairobi, Kenya — home to the SAI Office headquarters</figcaption>
          </figure>
        </div>
      </section>

      <CTASection />
    </>
  )
}
