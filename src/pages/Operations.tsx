import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { CTASection } from '../components/CTASection'
import { Reveal } from '../components/Reveal'
import { regions } from '../data/content'

export default function Operations() {
  return (
    <>
      <SEO
        title="Operations & Regional Offices | SAI Office Kenya"
        description="SAI Office operates in Kenya, Tanzania, Uganda and Rwanda. Find the address, phone and email for each regional office."
        path="/operations"
      />

      <PageHero
        eyebrow="Company / Operations"
        title="Four markets, one standard."
        intro="SAI Office operates from Nairobi, Kenya, with offices in Tanzania, Uganda and Rwanda. Each office carries its own address and direct contact details."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Operations' },
        ]}
        image="/images/official-sai-nairobi-skyline-632.webp"
        imageAlt="The Nairobi skyline at dusk"
        caption="Headquarters in Westlands, Nairobi"
        meta={['4 countries', 'Nairobi headquarters', 'Regional offices']}
      />

      <section className="section">
        <div className="container intro-grid">
          <Reveal>
            <div>
              <p className="eyebrow">Regional presence</p>
              <h2>A regional business with local offices.</h2>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose">
              <p>
                SAI Office’s East African operations cover Kenya, Tanzania, Uganda and Rwanda. The
                Nairobi headquarters sits at The Odyssey in Westlands, with regional offices serving
                their own markets.
              </p>
              <p>
                If you are unsure which office to contact, start with the Nairobi team — they can
                direct your enquiry to the right market.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="offices-heading">
        <div className="container">
          <div className="section-head">
            <div className="section-head__meta">
              <span className="section-index">01</span>
              <span className="eyebrow">Offices</span>
            </div>
            <div className="section-head__title">
              <h2 id="offices-heading">Where to find us.</h2>
              <p>Addresses and contact details as published by SAI Office.</p>
            </div>
          </div>

          <div className="region-grid">
            {regions.map((region) => (
              <article className="region-card" key={region.country}>
                <div className="region-card__head">
                  <h3>{region.country}</h3>
                  <span>{region.country === 'Kenya' ? 'Headquarters' : 'Regional office'}</span>
                </div>
                <p className="region-card__company">{region.company}</p>
                <address>
                  {region.address.map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </address>
                <div className="region-card__contact">
                  {region.phone.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/[^\d+]/g, '')}`}>
                      <Phone size={14} aria-hidden="true" />
                      {phone}
                    </a>
                  ))}
                  <a href={`mailto:${region.email}`}>
                    <Mail size={14} aria-hidden="true" />
                    {region.email}
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="notice" style={{ marginTop: 32 }}>
            <MapPin size={18} aria-hidden="true" />
            <p>
              Office details are reproduced from SAI Office’s published contact information as part
              of this independent concept. Confirm current details with the company before visiting
              or sending correspondence.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split-panel">
            <div>
              <p className="eyebrow">Nairobi HQ</p>
              <h3>The Odyssey, Westlands.</h3>
              <p>
                SAI Office moved its headquarters to The Odyssey on Muthithi Road in 2018. The
                office occupies the 8th and 9th floors.
              </p>
              <ul>
                <li>
                  <MapPin size={15} aria-hidden="true" />
                  The Odyssey, 8th &amp; 9th Floor
                </li>
                <li>
                  <MapPin size={15} aria-hidden="true" />
                  No. 84 Muthithi Road, Westlands
                </li>
                <li>
                  <MapPin size={15} aria-hidden="true" />
                  P.O. Box 61663 – 00200, Nairobi
                </li>
              </ul>
              <div style={{ marginTop: 18 }}>
                <Link to="/contact" className="link-arrow">
                  Contact the Nairobi team
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div>
              <p className="eyebrow">Warehouse</p>
              <h3>Funzi Road, Industrial Area.</h3>
              <p>
                In 2012 the warehouse moved to a 110,000 sq. ft. facility on Funzi Road in Nairobi’s
                Industrial Area, as published in the company timeline.
              </p>
              <ul>
                <li>
                  <MapPin size={15} aria-hidden="true" />
                  Funzi Road, Industrial Area
                </li>
                <li>
                  <MapPin size={15} aria-hidden="true" />
                  110,000 sq. ft. facility
                </li>
                <li>
                  <MapPin size={15} aria-hidden="true" />
                  Nairobi, Kenya
                </li>
              </ul>
              <div style={{ marginTop: 18 }}>
                <Link to="/about" className="link-arrow">
                  Read the company timeline
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Need the right regional contact?"
        text="Tell the team where you are and what you need, and they can connect you with the right office."
      />
    </>
  )
}
