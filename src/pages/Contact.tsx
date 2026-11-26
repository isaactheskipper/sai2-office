import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'
import { site } from '../data/site'

const routes = [
  {
    title: 'Sales & quotations',
    body: 'For pricing, product availability, catalogue questions and new orders.',
    link: '/request-a-quote',
    label: 'Request a quote',
  },
  {
    title: 'Technical support',
    body: 'For installation, maintenance and servicing of equipment already supplied.',
    link: '/services',
    label: 'See services',
  },
  {
    title: 'Regional offices',
    body: 'For customers in Tanzania, Uganda and Rwanda, with direct office details.',
    link: '/operations',
    label: 'Find your office',
  },
]

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact | SAI Office Kenya"
        description="Contact SAI Office Kenya at The Odyssey, Westlands, Nairobi. Call +254 709 091 000 or email info@saioffice.co.ke."
        path="/contact"
      />

      <PageHero
        eyebrow="Contact"
        title="Start a conversation."
        intro="Call, email or visit the Nairobi headquarters. If you already know what you need, a quote request is the fastest way to give the team the detail."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
        meta={['Nairobi headquarters', 'Phone & email', 'Regional offices available']}
        actions={
          <>
            <Link to="/request-a-quote" className="btn btn--primary">
              Request a quote
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a href={site.phoneHref} className="btn btn--secondary">
              Call {site.phone}
            </a>
          </>
        }
      />

      <section className="section">
        <div className="container contact-layout">
          <div>
            <div className="contact-block">
              <p className="eyebrow">Head office</p>
              <h2>SAI Office Kenya</h2>
              <div className="contact-list">
                <div>
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <strong>Address</strong>
                    The Odyssey, 8th &amp; 9th Floor
                    <br />
                    No. 84 Muthithi Road, Westlands
                    <br />
                    Nairobi, Kenya
                    <br />
                    P.O. Box 61663 – 00200
                  </div>
                </div>
                <a href={site.phoneHref}>
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <strong>Phone</strong>
                    {site.phone}
                  </div>
                </a>
                <a href={site.emailHref}>
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <strong>Email</strong>
                    {site.email}
                  </div>
                </a>
                <div>
                  <Clock size={18} aria-hidden="true" />
                  <div>
                    <strong>Office hours</strong>
                    Monday to Friday, during normal business hours. Confirm current hours with the
                    office before visiting.
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-routes">
              {routes.map((route) => (
                <Link className="contact-route" to={route.link} key={route.title}>
                  <div>
                    <h3>{route.title}</h3>
                    <p>{route.body}</p>
                  </div>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              ))}
            </div>

            <p className="contact-note">
              Prefer to write it out?{' '}
              <Link to="/request-a-quote" className="text-link">
                Use the quote request form
              </Link>{' '}
              to include quantities and site details in one go.
            </p>
          </div>

          <div>
            <figure className="map-frame">
              <iframe
                title="Map showing The Odyssey, Muthithi Road, Westlands, Nairobi"
                src="https://www.google.com/maps?q=The+Odyssey+Muthithi+Road+Westlands+Nairobi&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <figcaption>
                Approximate location of The Odyssey, Muthithi Road, Westlands. Map provided by
                Google Maps.
              </figcaption>
            </figure>

            <div className="notice" style={{ marginTop: 20 }}>
              <MapPin size={18} aria-hidden="true" />
              <p>
                This is an independent redesign concept, not the official SAI Office website.
                Address, phone and email are reproduced from SAI Office’s published details —
                confirm them with the company before relying on them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="contact-next-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div className="section-head__meta">
                <span className="section-index">01</span>
                <span className="eyebrow">Before you call</span>
              </div>
              <div className="section-head__title">
                <h2 id="contact-next-heading">A little detail goes a long way.</h2>
                <p>
                  Having these to hand helps the team respond accurately on the first call or email.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="icon-grid">
            <div className="icon-grid__item">
              <span className="section-index">01</span>
              <h3 style={{ marginTop: 14 }}>What you need</h3>
              <p>
                The product or solution area, a short description and any model or catalogue
                references.
              </p>
            </div>
            <div className="icon-grid__item">
              <span className="section-index">02</span>
              <h3 style={{ marginTop: 14 }}>How many</h3>
              <p>
                Quantities, or the size of the space for furniture and cooling requirements.
              </p>
            </div>
            <div className="icon-grid__item">
              <span className="section-index">03</span>
              <h3 style={{ marginTop: 14 }}>Where and when</h3>
              <p>
                Delivery location, any site access considerations and the timeline you are working
                to.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready when you are."
        text="Send the requirement through the quote form, or call the Nairobi office to talk it through."
      />
    </>
  )
}
