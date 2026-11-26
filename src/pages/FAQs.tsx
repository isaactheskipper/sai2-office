import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { faqs } from '../data/content'

const groups = [
  {
    title: 'Ordering & quotes',
    items: faqs.slice(0, 2),
  },
  {
    title: 'Products & catalogues',
    items: faqs.slice(2, 4),
  },
  {
    title: 'Delivery & availability',
    items: faqs.slice(4, 6),
  },
]

export default function FAQs() {
  const [open, setOpen] = useState<string | null>('How do I request a quote?')

  return (
    <>
      <SEO
        title="FAQs | SAI Office Kenya"
        description="Answers to common questions about requesting quotes, catalogues, leasing, delivery and SAI Office’s regional operations."
        path="/faqs"
      />

      <PageHero
        eyebrow="FAQs"
        title="Questions, answered plainly."
        intro="A short set of answers about ordering, catalogues, leasing and delivery. If your question is not here, the team can help directly."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'FAQs' },
        ]}
        meta={['Ordering', 'Catalogues', 'Delivery']}
        actions={
          <Link to="/contact" className="btn btn--primary">
            Ask the team
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        }
      />

      <section className="section">
        <div className="container faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Common questions</p>
            <h2>Before you get in touch.</h2>
            <p className="prose">
              These answers summarise what SAI Office publishes. For anything specific to your
              order, contact the office directly.
            </p>
            <div className="faq-aside__contact">
              <a href="tel:+254709091000" className="link-arrow">
                +254 709 091 000
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="mailto:info@saioffice.co.ke" className="link-arrow">
                info@saioffice.co.ke
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            {groups.map((group) => (
              <div className="faq-group" key={group.title}>
                <h2 className="faq-group__title">{group.title}</h2>
                <div className="faq-list">
                  {group.items.map((faq) => {
                    const isOpen = open === faq.question
                    return (
                      <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
                        <h3 style={{ margin: 0 }}>
                          <button
                            type="button"
                            className="faq-question"
                            aria-expanded={isOpen}
                            aria-controls={`faq-answer-${faq.question.replace(/\W+/g, '-')}`}
                            id={`faq-question-${faq.question.replace(/\W+/g, '-')}`}
                            onClick={() => setOpen(isOpen ? null : faq.question)}
                          >
                            <span>{faq.question}</span>
                            <ChevronDown size={20} aria-hidden="true" />
                          </button>
                        </h3>
                        <div
                          className="faq-answer"
                          id={`faq-answer-${faq.question.replace(/\W+/g, '-')}`}
                          role="region"
                          aria-labelledby={`faq-question-${faq.question.replace(/\W+/g, '-')}`}
                          hidden={!isOpen}
                        >
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="partner-panel">
            <div>
              <p className="eyebrow">Still unsure?</p>
              <h2>Ask a specific question.</h2>
            </div>
            <div>
              <p className="prose">
                For stock, pricing, lead times or a specific product, contact the sales team. This
                site does not show live inventory or prices.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
                <Link to="/request-a-quote" className="btn btn--primary">
                  Request a quote
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn--secondary">
                  Contact details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to move forward?"
        text="Send the requirement through the quote form and the team can take it from there."
      />
    </>
  )
}
