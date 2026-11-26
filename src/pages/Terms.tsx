import { Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { site } from '../data/site'

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Use | SAI Office Kenya Concept"
        description="Terms of use for this independent SAI Office Kenya redesign concept, including content accuracy and intellectual property notes."
        path="/terms"
        noindex
      />

      <PageHero
        eyebrow="Legal"
        title="Terms of use."
        intro="The ground rules for this independent concept site, including what the content does and does not represent."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Terms' },
        ]}
        meta={['Concept site', 'No commercial offering', 'Content as published']}
      />

      <section className="legal">
        <div className="container container--narrow">
          <div className="prose">
            <h2>1. Independent concept</h2>
            <p>
              This website is an independent redesign concept created to demonstrate a possible
              design direction for SAI Office Kenya. It is not the official website of SAI Office,
              Sai Office Supplies Limited or the Ramco Group, and it is not affiliated with,
              endorsed by, sponsored by or authorised by any of them.
            </p>

            <h2>2. No commercial offering</h2>
            <p>
              Nothing on this site is an offer to sell, a quotation, a price list or a commitment to
              supply. Product categories, services and catalogue references are descriptive only.
              No live inventory, pricing, lead time or availability is represented. Any real enquiry
              must be made directly to SAI Office.
            </p>

            <h2>3. Accuracy of information</h2>
            <p>
              Company details, timeline dates, brand relationships and office addresses are
              reproduced from information published by SAI Office and are believed to be accurate at
              the time of writing. They may change. This concept does not warrant that any detail is
              current or complete, and you should confirm it with SAI Office before relying on it.
            </p>
            <p>
              Photography on this site includes illustrative editorial images that do not depict SAI
              Office premises, employees, products or customers unless explicitly captioned as
              official.
            </p>

            <h2>4. Brand names and intellectual property</h2>
            <p>
              SAI Office, Officepoint, Skoolpoint and Veda, and all third-party brand names and logos
              shown, are the property of their respective owners. They appear here for descriptive
              and demonstrative purposes only. Their inclusion does not imply endorsement of this
              concept, a current distributorship, or any partnership beyond what SAI Office
              publishes.
            </p>
            <p>
              Catalogue PDF files are published by SAI Office and are hosted here as part of this
              concept. All rights in those files remain with their owner.
            </p>

            <h2>5. Demo form</h2>
            <p>
              The quote form is a demonstration. It validates input in the browser and displays a
              preview, but does not transmit data. Do not use it to send confidential, personal or
              time-sensitive information. See the <Link to="/privacy">privacy note</Link>.
            </p>

            <h2>6. External links and embedded content</h2>
            <p>
              Links to third-party sites, including brand websites and the embedded Google Map, are
              provided for convenience. This concept does not control and is not responsible for
              third-party content, terms or availability.
            </p>

            <h2>7. No warranties</h2>
            <p>
              This site is provided “as is” for demonstration purposes, without warranties of any
              kind, express or implied, including fitness for a particular purpose or
              non-infringement. To the extent permitted by law, no liability is accepted for loss
              arising from use of this concept.
            </p>

            <h2>8. Contact</h2>
            <p>
              For the real company, use the details published by SAI Office. The contact information
              reproduced in this concept is <a href={site.phoneHref}>{site.phone}</a> and{' '}
              <a href={site.emailHref}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
