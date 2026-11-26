import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'

const areas = [
  {
    id: 'desking',
    eyebrow: '01 / Desking',
    title: 'Desks that fit the work.',
    body: 'Executive desks, reception counters, bench desking and meeting tables. The published furniture catalogue is the best guide to the styles and finishes available.',
    facts: [
      'Executive and managerial desks',
      'Reception and counter solutions',
      'Bench desking and meeting tables',
    ],
    image: '/images/official-sai-office-furniture-0002-desking-solutions-632.webp',
    alt: 'A workstation with a desk, monitor and task chair',
    link: { to: '/catalogues', label: 'Furniture catalogue' },
  },
  {
    id: 'seating',
    eyebrow: '02 / Seating',
    title: 'Chairs specified for the hours.',
    body: 'Task chairs, executive seating, visitor chairs and soft seating. Seating is the piece of furniture a team uses longest, so it is worth specifying properly.',
    facts: ['Task and operator chairs', 'Executive and visitor seating', 'Soft seating for reception and breakout'],
    image: '/images/official-sai-office-furniture-0001-chair-solutions-632.webp',
    alt: 'A modern office chair beside a desk',
    link: { to: '/request-a-quote', label: 'Discuss seating' },
  },
  {
    id: 'filing',
    eyebrow: '03 / Filing & storage',
    title: 'Storage that keeps order.',
    body: 'Filing cabinets, cupboards, bookcases and pedestals. Storage is planned alongside the desk layout so the room works as a whole.',
    facts: ['Filing cabinets and cupboards', 'Bookcases and shelving', 'Under-desk pedestals'],
    image: '/images/official-sai-office-furniture-0000-filling-solution-632.webp',
    alt: 'Office filing and storage units',
    link: { to: '/request-a-quote', label: 'Plan storage' },
  },
]

export default function Furniture() {
  return (
    <>
      <SEO
        title="Office Furniture | SAI Office Kenya"
        description="Office furniture from SAI Office Kenya: desking, seating and filing solutions for executive offices, reception areas and teams."
        path="/solutions/office-furniture"
      />

      <PageHero
        eyebrow="Solutions / Office Furniture"
        title="Workspaces built around people."
        intro="Desking, seating and storage for executive offices, reception areas and the teams in between — practical furniture, specified around the room it needs to fill."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/solutions' },
          { label: 'Office Furniture' },
        ]}
        image="/images/official-sai-office-furniture-0001-chair-solutions-632.webp"
        imageAlt="A modern office chair beside a desk in a bright workspace"
        caption="Desking, seating and storage"
        meta={['Desking', 'Seating', 'Filing & storage']}
        actions={
          <>
            <Link to="/request-a-quote" className="btn btn--primary">
              Request a quote
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/catalogues" className="btn btn--secondary">
              Furniture catalogue
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Furniture</p>
              <h2>A room is more than the sum of its desks.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose">
              <p>
                Furniture shapes how a team works: how easily people move, where conversations
                happen and whether a room feels calm or crowded. SAI Office supplies desking,
                seating and filing solutions for offices of different sizes and characters.
              </p>
              <p>
                The range covers executive offices, reception areas, open-plan floors and meeting
                rooms. Requirements can be scoped from a single piece to a full floor, and the
                published furniture catalogue shows the styles and finishes in the range.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          {areas.map((area, index) => (
            <article
              className={`feature-row${index % 2 === 1 ? ' feature-row--reverse' : ''}`}
              id={area.id}
              key={area.id}
            >
              <figure className="feature-row__media">
                <img src={area.image} alt={area.alt} width="632" height="474" loading="lazy" />
                <figcaption>{area.eyebrow.split(' / ')[1]}</figcaption>
              </figure>
              <div className="feature-row__copy">
                <p className="eyebrow">{area.eyebrow}</p>
                <h2>{area.title}</h2>
                <p className="prose">{area.body}</p>
                <ul className="feature-row__list">
                  {area.facts.map((fact) => (
                    <li key={fact}>
                      <Check size={15} aria-hidden="true" />
                      {fact}
                    </li>
                  ))}
                </ul>
                <Link to={area.link.to} className="link-arrow">
                  {area.link.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">04</span>
              <span className="eyebrow">How it works</span>
            </div>
            <div className="section-head__title">
              <h2>From a room to a floor.</h2>
              <p>Three straightforward steps, whether you are furnishing one office or a whole site.</p>
            </div>
          </div>

          <div className="icon-grid">
            <div className="icon-grid__item">
              <span className="section-index">01</span>
              <h3 style={{ marginTop: 14 }}>Share the space</h3>
              <p>
                Tell the team the rooms, headcount and the feel you want. Floor plans help but are
                not essential.
              </p>
            </div>
            <div className="icon-grid__item">
              <span className="section-index">02</span>
              <h3 style={{ marginTop: 14 }}>Review the range</h3>
              <p>
                Work through the published furniture catalogue with the team and narrow the
                desking, seating and storage options.
              </p>
            </div>
            <div className="icon-grid__item">
              <span className="section-index">03</span>
              <h3 style={{ marginTop: 14 }}>Confirm and deliver</h3>
              <p>
                Agree the specification and delivery arrangements. SAI Office publishes a delivery
                commitment of within 48 hours of order placement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">Catalogue</p>
              <h2>Furniture Catalogue 2024.</h2>
            </div>
            <div>
              <p className="prose">
                The published furniture catalogue covers desking, seating and storage across the
                range. Open it as a PDF, or ask the team for guidance on a specific room.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
                <a
                  href="/catalogues/furniture-2024.pdf"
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
        title="Furnishing a new space?"
        text="Send the room count, headcount and timeline and the team can help scope the furniture requirement."
      />
    </>
  )
}
