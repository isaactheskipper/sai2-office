import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'
import { CatalogueCard } from '../components/CatalogueCard'
import { brands, catalogues } from '../data/content'

const categories = [
  {
    title: 'Office stationery',
    body: 'Everyday consumables for the desk, meeting room and print room — the items a business reorders without thinking twice.',
    image: '/images/official-sai-stationery-0000-stationery-1-632.webp',
    alt: 'Coloured pens, pencils and rulers arranged on a surface',
  },
  {
    title: 'School supplies',
    body: 'Exercise books, writing instruments and classroom essentials through the Skoolpoint range introduced in 2004.',
    image: '/images/workspace-desk-900.webp',
    alt: 'Notebooks, pens and desk accessories arranged neatly',
  },
  {
    title: 'Art & craft',
    body: 'Colour, craft and creative materials through Veda and the Crayola range, for schools and creative teams.',
    image: '/images/official-sai-stationery-0000-stationery-1-400.webp',
    alt: 'A selection of coloured stationery',
  },
  {
    title: 'Filing & archiving',
    body: 'Folders, box files, binders and archive storage to keep documents ordered and retrievable.',
    image: '/images/official-sai-office-furniture-0000-filling-solution-632.webp',
    alt: 'Filing cabinets and document storage',
  },
  {
    title: 'Writing instruments',
    body: 'Pens, pencils, markers and refills from established stationery brands for daily office use.',
    image: '/images/workspace-desk-600.webp',
    alt: 'Pens and writing tools on a desk',
  },
  {
    title: 'Adhesives & desk tools',
    body: 'Glues, tapes, scissors and correction products, including the UHU range SAI Office distributes.',
    image: '/images/official-sai-stationery-0000-stationery-1-632.webp',
    alt: 'Stationery tools laid out on a desk',
  },
]

const stationeryBrands = ['Crayola', 'UHU', 'Staedtler', 'Uni-ball', 'Kangaroo', 'Officepoint']

export default function Stationery() {
  const brandLogos = brands.filter((brand) => stationeryBrands.includes(brand.name))
  const stationeryCatalogues = catalogues.filter(
    (catalogue) => catalogue.category === 'Stationery' || catalogue.title.includes('IT Accessories'),
  )

  return (
    <>
      <SEO
        title="Stationery & Office Supplies | SAI Office Kenya"
        description="Office and school stationery through Officepoint, Veda and Skoolpoint, with writing, art and adhesive brands including Crayola and UHU."
        path="/solutions/stationery"
      />

      <PageHero
        eyebrow="Solutions / Stationery"
        title="The everyday, done properly."
        intro="Office and school stationery, writing instruments, art materials and desk essentials — through SAI Office’s own ranges and the brands it distributes."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/solutions' },
          { label: 'Stationery & Office Supplies' },
        ]}
        image="/images/official-sai-stationery-0000-stationery-1-632.webp"
        imageAlt="Coloured pens, pencils and rulers arranged on a desk"
        caption="Office and school stationery"
        meta={['Officepoint & Veda', 'Skoolpoint school range', 'Crayola & UHU']}
        actions={
          <Link to="/request-a-quote" className="btn btn--primary">
            Request a quote
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Everyday essentials</p>
              <h2>The supplies that keep an office running.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <div className="prose">
                <p>
                  Stationery is the least glamorous part of a workplace and one of the most
                  constant. SAI Office supplies office and school stationery at scale, with its own
                  Officepoint, Skoolpoint and Veda ranges alongside international brands.
                </p>
                <p>
                  SAI Office publishes that it is an authorised Crayola and UHU distributor for East
                  Africa, and names Staedtler, Uni-ball and Kangaroo among the stationery brands it
                  sells.
                </p>
              </div>
              <div className="fact-row">
                <div>
                  <strong>Officepoint</strong>
                  <span>Introduced in 2004</span>
                </div>
                <div>
                  <strong>Skoolpoint</strong>
                  <span>School range, since 2004</span>
                </div>
                <div>
                  <strong>Veda</strong>
                  <span>Stationery collection</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="stationery-range-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">The range</span>
            </div>
            <div className="section-head__title">
              <h2 id="stationery-range-heading">Six groups of supplies.</h2>
              <p>
                A broad range, described here by category rather than by individual product or
                price.
              </p>
            </div>
          </div>

          <div className="category-cards">
            {categories.map((category) => (
              <article className="category-card" key={category.title}>
                <div className="category-card__media">
                  <img
                    src={category.image}
                    alt={category.alt}
                    width="632"
                    height="474"
                    loading="lazy"
                  />
                </div>
                <div className="category-card__body">
                  <h3>{category.title}</h3>
                  <p>{category.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="stationery-brands-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">02</span>
              <span className="eyebrow">Brands</span>
            </div>
            <div className="section-head__title">
              <h2 id="stationery-brands-heading">Names you already know.</h2>
              <p>
                Brand relationships are described as published by SAI Office. Confirm availability
                of specific lines with the team.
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

          <div className="split-panel" style={{ marginTop: 40 }}>
            <div>
              <p className="eyebrow">Own ranges</p>
              <h3>Officepoint, Skoolpoint and Veda.</h3>
              <p>
                SAI Office’s own stationery ranges cover office consumables, school supplies and a
                broader Veda collection. The published catalogues are the clearest view of what is
                available.
              </p>
            </div>
            <div>
              <p className="eyebrow">Distributed brands</p>
              <h3>Crayola and UHU.</h3>
              <p>
                SAI Office publishes that it is an authorised Crayola and UHU distributor for East
                Africa, supporting schools, retailers and corporate buyers across the region.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="stationery-catalogue-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">03</span>
              <span className="eyebrow">Catalogues</span>
            </div>
            <div className="section-head__title">
              <h2 id="stationery-catalogue-heading">Browse before you ask.</h2>
              <p>The published stationery catalogues, available as PDF files.</p>
            </div>
          </div>

          <div className="catalogue-grid">
            {stationeryCatalogues.map((catalogue) => (
              <CatalogueCard key={catalogue.file} catalogue={catalogue} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">Ordering</p>
              <h2>Buying for a team, a school or a branch?</h2>
            </div>
            <div>
              <p className="prose">
                Share the items, quantities and delivery location and the team can prepare a
                quotation. SAI Office publishes a delivery commitment of within 48 hours of order
                placement; confirm arrangements for your site with the team.
              </p>
              <ul className="feature-row__list" style={{ marginTop: 18 }}>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Bulk and recurring supply requirements
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Office, school and creative ranges
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Delivery across Nairobi and beyond
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Tell us what you need to restock."
        text="Send a list, a catalogue reference or a description of the requirement and the team can respond with a quotation."
      />
    </>
  )
}
