import { Link } from 'react-router-dom'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { site } from '../data/site'

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Note | SAI Office Kenya Concept"
        description="How this independent SAI Office Kenya redesign concept handles data, cookies and third-party resources."
        path="/privacy"
        noindex
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy note."
        intro="A plain-language explanation of what this concept site does and does not do with your information."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Privacy' },
        ]}
        meta={['No accounts', 'No analytics', 'No form submissions']}
      />

      <section className="legal">
        <div className="container container--narrow">
          <div className="prose">
            <p>
              <strong>Last updated:</strong> this is a design concept and is not the official SAI
              Office website. This note describes the behaviour of this concept only.
            </p>

            <h2>1. Who this note covers</h2>
            <p>
              This website is an independent redesign concept for SAI Office Kenya. It is not
              operated by, affiliated with, or authorised by SAI Office. Privacy practices of the
              official SAI Office website are set by that company and are not described here.
            </p>

            <h2>2. Information you enter</h2>
            <p>
              The quote form on this site validates your input in the browser and then shows a
              preview. It has no backend and does not transmit, store or forward the information you
              type. Nothing is sent to SAI Office or to any third party. If you close or reload the
              page, the form contents are lost.
            </p>
            <p>
              The form may offer a link that opens your own email application with the details
              pre-filled. Nothing is sent until you choose to send that email yourself, and it is
              then handled by your email provider.
            </p>

            <h2>3. Cookies and analytics</h2>
            <p>
              This concept does not set cookies, does not use analytics or advertising scripts, and
              does not create user accounts. No tracking pixels are included.
            </p>

            <h2>4. Fonts and assets</h2>
            <p>
              Fonts, images, brand logos and catalogue PDF files are served from this site rather
              than from third-party content networks. Requests to this site are handled by its
              hosting provider, which may keep standard server logs as part of normal operation.
            </p>

            <h2>5. Embedded map</h2>
            <p>
              The contact page includes an embedded Google Map. Loading that map causes your browser
              to request content from Google, which may receive your IP address and set its own
              cookies or similar technologies. Google’s privacy policy applies to that request. If
              you prefer to avoid it, use the written address on the contact page instead.
            </p>

            <h2>6. External links</h2>
            <p>
              Links to brand websites, catalogue PDFs and email or phone links take you outside this
              concept. Those destinations have their own terms and privacy practices.
            </p>

            <h2>7. Contact</h2>
            <p>
              This concept has no data controller for form submissions, because none are collected.
              For questions about SAI Office’s own data practices, contact the company through the
              details published on its official website. The details reproduced in this concept are:
              {' '}
              <a href={site.emailHref}>{site.email}</a> and <a href={site.phoneHref}>{site.phone}</a>.
            </p>

            <h2>8. Changes</h2>
            <p>
              If this concept is developed further, this note should be updated before any form,
              analytics or account functionality is added. See also the{' '}
              <Link to="/terms">terms of use</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
