import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, ArrowUpRight, Check, Info, Mail, Phone, Send } from 'lucide-react'
import { SEO } from '../components/SEO'
import { PageHero } from '../components/PageHero'
import { site } from '../data/site'
import { quoteSolutions } from '../data/content'

type Values = {
  name: string
  company: string
  email: string
  phone: string
  solution: string
  location: string
  message: string
  consent: boolean
  website: string
}

type Errors = Partial<Record<keyof Values, string>>

const initialValues: Values = {
  name: '',
  company: '',
  email: '',
  phone: '',
  solution: '',
  location: '',
  message: '',
  consent: false,
  website: '',
}

function validate(values: Values): Errors {
  const errors: Errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Please enter an email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.solution) errors.solution = 'Please choose a solution area.'
  if (!values.message.trim()) {
    errors.message = 'Please describe what you need.'
  } else if (values.message.trim().length < 20) {
    errors.message = 'Please add a little more detail (at least 20 characters).'
  }
  if (!values.consent) errors.consent = 'Please confirm you understand this is a demo form.'

  return errors
}

const fieldIds: Record<string, string> = {
  name: 'quote-name',
  email: 'quote-email',
  solution: 'quote-solution',
  message: 'quote-message',
  consent: 'quote-consent',
}

export default function Quote() {
  const [values, setValues] = useState<Values>(initialValues)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'demo'>('idle')
  const summaryRef = useRef<HTMLDivElement>(null)
  const resultRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const update = <K extends keyof Values>(field: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (values.website) return

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }

    setStatus('submitting')
    timerRef.current = window.setTimeout(() => {
      setStatus('demo')
      window.requestAnimationFrame(() => resultRef.current?.focus())
    }, 900)
  }

  const errorEntries = Object.entries(errors).filter(([key]) => fieldIds[key])

  const mailtoBody = encodeURIComponent(
    [
      `Name: ${values.name}`,
      values.company ? `Company: ${values.company}` : '',
      `Email: ${values.email}`,
      values.phone ? `Phone: ${values.phone}` : '',
      `Solution area: ${values.solution}`,
      values.location ? `Location: ${values.location}` : '',
      '',
      values.message,
    ]
      .filter(Boolean)
      .join('\n'),
  )

  return (
    <>
      <SEO
        title="Request a Quote | SAI Office Kenya"
        description="Request a quotation for IT and office automation, stationery, furniture, solar, cooling or equipment leasing from SAI Office Kenya."
        path="/request-a-quote"
      />

      <PageHero
        eyebrow="Request a quote"
        title="Tell us what you need."
        intro="Share the requirement, quantities and location, and the team can prepare a response. The more detail you give, the more accurate the quotation."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Request a quote' },
        ]}
        meta={['No account needed', 'Replies by email or phone', 'Nairobi & East Africa']}
      />

      <section className="section">
        <div className="container quote-layout">
          <div className="quote-form-wrap">
            <div className="form-note" role="note">
              <Info size={17} aria-hidden="true" />
              <p>
                <strong>Demo form.</strong> This independent concept has no backend. Submitting the
                form validates your details and shows a preview, but nothing is sent to SAI Office.
                Use the email or phone links shown afterwards to contact the company directly.
              </p>
            </div>

            {status === 'demo' ? (
              <div className="form-result" ref={resultRef} tabIndex={-1} aria-live="polite">
                <p className="badge badge--green">Validation complete — not sent</p>
                <h2>Your details look complete.</h2>
                <p>
                  Nothing was transmitted. This demo form does not connect to SAI Office or any
                  server. To make the enquiry for real, send the same details by email or call the
                  office.
                </p>

                <dl className="form-result__summary">
                  <div>
                    <dt>Name</dt>
                    <dd>{values.name}</dd>
                  </div>
                  {values.company && (
                    <div>
                      <dt>Company</dt>
                      <dd>{values.company}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Email</dt>
                    <dd>{values.email}</dd>
                  </div>
                  <div>
                    <dt>Solution area</dt>
                    <dd>{values.solution}</dd>
                  </div>
                </dl>

                <div className="form-result__actions">
                  <a
                    href={`${site.emailHref}?subject=${encodeURIComponent(
                      `Quote request — ${values.solution}`,
                    )}&body=${mailtoBody}`}
                    className="btn btn--primary"
                  >
                    <Mail size={16} aria-hidden="true" />
                    Open email with these details
                  </a>
                  <a href={site.phoneHref} className="btn btn--secondary">
                    <Phone size={16} aria-hidden="true" />
                    Call {site.phone}
                  </a>
                </div>

                <button
                  type="button"
                  className="back-link"
                  style={{ marginTop: 18 }}
                  onClick={() => setStatus('idle')}
                >
                  Edit the form
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                {errorEntries.length > 0 && (
                  <div
                    className="error-summary"
                    ref={summaryRef}
                    tabIndex={-1}
                    role="alert"
                    aria-labelledby="error-summary-title"
                  >
                    <h2 id="error-summary-title">
                      <AlertCircle size={16} aria-hidden="true" style={{ marginRight: 6 }} />
                      Please check {errorEntries.length} field
                      {errorEntries.length === 1 ? '' : 's'}
                    </h2>
                    <ul>
                      {errorEntries.map(([key, message]) => (
                        <li key={key}>
                          <a href={`#${fieldIds[key]}`}>{message}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="quote-name">
                      Full name <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(event) => update('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'quote-name-error' : undefined}
                    />
                    {errors.name && (
                      <p className="field__error" id="quote-name-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="quote-company">Company / organisation</label>
                    <input
                      id="quote-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(event) => update('company', event.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="quote-email">
                      Email <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(event) => update('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'quote-email-error' : undefined}
                    />
                    {errors.email && (
                      <p className="field__error" id="quote-email-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="quote-phone">Phone</label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(event) => update('phone', event.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="quote-solution">
                      Solution area <span className="req" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="quote-solution"
                      name="solution"
                      required
                      value={values.solution}
                      onChange={(event) => update('solution', event.target.value)}
                      aria-invalid={Boolean(errors.solution)}
                      aria-describedby={errors.solution ? 'quote-solution-error' : undefined}
                    >
                      <option value="">Select a solution area</option>
                      {quoteSolutions.map((solution) => (
                        <option key={solution} value={solution}>
                          {solution}
                        </option>
                      ))}
                    </select>
                    {errors.solution && (
                      <p className="field__error" id="quote-solution-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.solution}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor="quote-location">Delivery location</label>
                    <input
                      id="quote-location"
                      name="location"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="City, town or site"
                      value={values.location}
                      onChange={(event) => update('location', event.target.value)}
                    />
                  </div>

                  <div className="field field--full">
                    <label htmlFor="quote-message">
                      What do you need? <span className="req" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="quote-message"
                      name="message"
                      required
                      value={values.message}
                      onChange={(event) => update('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'quote-message-error quote-message-hint' : 'quote-message-hint'
                      }
                      placeholder="Describe the products or solution, quantities, room sizes or the equipment involved."
                    />
                    <p className="field__hint" id="quote-message-hint">
                      Include catalogue references or model numbers if you have them. Do not include
                      sensitive personal information.
                    </p>
                    {errors.message && (
                      <p className="field__error" id="quote-message-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field field--checkbox">
                  <label htmlFor="quote-consent">
                    <input
                      id="quote-consent"
                      name="consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={(event) => update('consent', event.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'quote-consent-error' : undefined}
                    />
                    <span>
                      I understand this is a demonstration form and that nothing will be sent to SAI
                      Office. <span className="req" aria-hidden="true">*</span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="field__error" id="quote-consent-error">
                      <AlertCircle size={14} aria-hidden="true" />
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="quote-website">Leave this field empty</label>
                  <input
                    id="quote-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(event) => update('website', event.target.value)}
                  />
                </div>

                <div className="form-submit">
                  <button type="submit" className="btn btn--primary" disabled={status === 'submitting'}>
                    {status === 'submitting' ? (
                      <>
                        <span className="spinner" aria-hidden="true" />
                        Validating…
                      </>
                    ) : (
                      <>
                        Review request
                        <Send size={16} aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p>
                    No data leaves your browser. See the{' '}
                    <Link to="/privacy" className="text-link">
                      privacy note
                    </Link>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>

          <aside className="quote-aside">
            <p className="eyebrow">What happens next</p>
            <h2>A real request, handled by the team.</h2>
            <p className="prose">
              On the official site, a quote request reaches the SAI Office sales team, who can
              confirm availability and pricing and arrange delivery or installation.
            </p>

            <ul className="quote-aside__list">
              <li>
                <Check size={15} aria-hidden="true" />
                Include the solution area and a short description
              </li>
              <li>
                <Check size={15} aria-hidden="true" />
                Add quantities, room sizes or equipment details
              </li>
              <li>
                <Check size={15} aria-hidden="true" />
                Mention the delivery location and timeline
              </li>
              <li>
                <Check size={15} aria-hidden="true" />
                Attach catalogue references where you have them
              </li>
            </ul>

            <div className="quote-aside__contact">
              <h3>Prefer to talk?</h3>
              <a href={site.phoneHref}>
                <Phone size={15} aria-hidden="true" />
                {site.phone}
              </a>
              <a href={site.emailHref}>
                <Mail size={15} aria-hidden="true" />
                {site.email}
              </a>
              <p style={{ marginTop: 10, fontSize: '0.8125rem', color: 'var(--muted)' }}>
                Contact details are reproduced from SAI Office’s published information.
              </p>
            </div>

            <div style={{ marginTop: 24 }}>
              <Link to="/contact" className="link-arrow">
                Contact &amp; office details
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
