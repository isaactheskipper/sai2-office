import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'
import { solutions } from '../data/content'

export default function Solutions() {
  return (
    <>
      <SEO
        title="Solutions | SAI Office Kenya"
        description="Explore SAI Office Kenya solutions: IT and office automation, stationery, office furniture, solar and power, cooling solutions and equipment leasing."
        path="/solutions"
      />

      <PageHero
        eyebrow="Solutions"
        title="Solutions for the way you work."
        intro="Six connected areas covering the technology, supplies and spaces a business runs on — supported from one Nairobi-based team."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]}
        image="/images/office-lounge-900.webp"
        imageAlt="A calm office lounge with soft seating and timber detailing"
        caption="Workplace, technology and supplies"
        meta={['6 solution areas', 'Installation & support', 'Nairobi & East Africa']}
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
              <p className="eyebrow">One partner</p>
              <h2>One partner across the places your business works.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose">
              <p>
                A workplace is made of many decisions: the printer that keeps documents moving, the
                chair a team sits in all day, the power that keeps the lights on, the stationery
                that never quite runs out. SAI Office brings those decisions into one relationship.
              </p>
              <p>
                Each solution can stand alone or connect to the others. Start with a single order,
                a floor of furniture or a leasing requirement — the team can help you scope what
                comes next.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="solution-list-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">Explore</span>
            </div>
            <div className="section-head__title">
              <h2 id="solution-list-heading">The range, area by area.</h2>
              <p>
                Every category below links to a dedicated page with the detail, imagery and
                catalogue access for that part of the business.
              </p>
            </div>
          </div>

          <div>
            {solutions.map((solution, index) => (
              <article
                className={`feature-row${index % 2 === 1 ? ' feature-row--reverse' : ''}`}
                id={solution.slug}
                key={solution.slug}
              >
                <figure className="feature-row__media">
                  <img
                    src={solution.image}
                    alt={solution.imageAlt}
                    width="900"
                    height="675"
                    loading="lazy"
                  />
                  <figcaption>{solution.title}</figcaption>
                </figure>
                <div className="feature-row__copy">
                  <p className="eyebrow">{solution.index} / Solution</p>
                  <h3>{solution.title}</h3>
                  <p className="prose">{solution.description}</p>
                  <ul className="feature-row__list">
                    {solution.facts.map((fact) => (
                      <li key={fact}>
                        <Check size={15} aria-hidden="true" />
                        {fact}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/solutions/${solution.slug}`} className="link-arrow">
                    Explore {solution.navTitle}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure which solution fits?"
        text="Describe the space, equipment or supply need and the team can point you to the right starting point."
      />
    </>
  )
}
