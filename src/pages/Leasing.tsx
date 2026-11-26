import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarClock, Check, FileCheck2, RefreshCw } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'

const benefits = [
  {
    icon: CalendarClock,
    title: 'Spread the cost',
    body: 'Leasing turns a large equipment purchase into a regular commitment, which can suit businesses that prefer predictable operating costs.',
  },
  {
    icon: RefreshCw,
    title: 'Keep equipment current',
    body: 'A leasing arrangement can make it easier to move to newer equipment when a term ends. Terms are agreed with Office Technologies Limited.',
  },
  {
    icon: FileCheck2,
    title: 'One clear agreement',
    body: 'Short- and long-term options are available for photocopiers and production printers, with the arrangement documented up front.',
  },
]

const steps = [
  {
    index: '01',
    title: 'Describe the requirement',
    body: 'Tell the team what the equipment needs to do, the volume involved and how long you would like the arrangement to run.',
  },
  {
    index: '02',
    title: 'Agree the terms',
    body: 'Office Technologies Limited sets out the leasing terms for the equipment, including the duration and the monthly commitment.',
  },
  {
    index: '03',
    title: 'Install and get going',
    body: 'Equipment is delivered and set up, with support from the SAI Office technical team for the equipment supplied.',
  },
]

export default function Leasing() {
  return (
    <>
      <SEO
        title="Equipment Leasing | SAI Office Kenya"
        description="Short- and long-term leasing of photocopiers and production printers through Office Technologies Limited, an affiliate of SAI Office Kenya."
        path="/solutions/leasing"
      />

      <PageHero
        eyebrow="Solutions / Leasing"
        title="Access without the capital outlay."
        intro="Short- and long-term leasing of photocopiers and production printers through Office Technologies Limited — an affiliate of SAI Office."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/solutions' },
          { label: 'Equipment Leasing' },
        ]}
        image="/images/official-sai-office-0008-leasing-2-632.webp"
        imageAlt="A person using a multifunction office printer"
        caption="Printing and document leasing"
        meta={['Office Technologies Limited', 'Short term', 'Long term']}
        actions={
          <Link to="/request-a-quote" className="btn btn--primary">
            Discuss leasing
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Leasing</p>
              <h2>Equipment as a service, not a capital project.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <div className="prose">
                <p>
                  Office Technologies Limited was established in 2003 to offer printing and document
                  leasing solutions. Today it is the affiliate through which SAI Office provides
                  short- and long-term leasing of photocopiers and production printers.
                </p>
                <p>
                  Leasing can suit organisations that want access to professional printing equipment
                  without committing the full purchase cost up front. Terms are agreed directly with
                  Office Technologies Limited.
                </p>
              </div>
              <div className="fact-row">
                <div>
                  <strong>2003</strong>
                  <span>Office Technologies Limited established</span>
                </div>
                <div>
                  <strong>Short term</strong>
                  <span>Flexible arrangements</span>
                </div>
                <div>
                  <strong>Long term</strong>
                  <span>Longer commitments</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="leasing-benefits-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">Why lease</span>
            </div>
            <div className="section-head__title">
              <h2 id="leasing-benefits-heading">Three reasons businesses lease.</h2>
              <p>
                The right choice depends on your organisation. These are the practical considerations
                worth discussing with the team.
              </p>
            </div>
          </div>

          <div className="icon-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon
              return (
                <div className="icon-grid__item" key={benefit.title}>
                  <Icon size={22} aria-hidden="true" />
                  <h3>{benefit.title}</h3>
                  <p>{benefit.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="leasing-steps-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">02</span>
              <span className="eyebrow">How it works</span>
            </div>
            <div className="section-head__title">
              <h2 id="leasing-steps-heading">A straightforward process.</h2>
              <p>Three steps from the first conversation to installed equipment.</p>
            </div>
          </div>

          <div className="timeline">
            {steps.map((step) => (
              <div className="timeline__item" key={step.index}>
                <span className="timeline__year">{step.index}</span>
                <h3 style={{ marginTop: 10, fontSize: '1.1rem' }}>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">What can be leased</p>
              <h2>Photocopiers and production printers.</h2>
            </div>
            <div>
              <p className="prose">
                SAI Office publishes that leasing covers photocopiers and production printers. If
                you are unsure whether a particular piece of equipment can be leased, describe it in
                a quote request and the team can confirm.
              </p>
              <ul className="feature-row__list" style={{ marginTop: 18 }}>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Photocopiers
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Production printers
                </li>
                <li>
                  <Check size={15} aria-hidden="true" />
                  Short- and long-term arrangements
                </li>
              </ul>
              <div style={{ marginTop: 20 }}>
                <Link to="/solutions/it-office-automation#printing-imaging" className="link-arrow">
                  Printing &amp; imaging hardware
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Thinking about leasing?"
        text="Share the equipment, monthly volume and preferred term, and the team can explain the leasing options."
      />
    </>
  )
}
