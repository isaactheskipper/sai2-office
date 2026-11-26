import type { ReactNode } from 'react'
import { SITE_URL } from '../data/site'
import { Breadcrumbs } from './Breadcrumbs'
import type { Crumb } from './Breadcrumbs'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  intro: string
  crumbs: Crumb[]
  image?: string
  imageAlt?: string
  caption?: string
  meta?: string[]
  actions?: ReactNode
  children?: ReactNode
}

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  image,
  imageAlt,
  caption,
  meta,
  actions,
  children,
}: PageHeroProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      ...(crumb.to ? { item: `${SITE_URL}${crumb.to}` } : {}),
    })),
  }

  return (
    <section className={`page-hero${image ? '' : ' page-hero--no-media'}`}>
      <div className="container">
        <Breadcrumbs items={crumbs} />

        <div className="page-hero__grid">
          <div className="page-hero__copy">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="lead">{intro}</p>

            {meta && meta.length > 0 && (
              <ul className="page-hero__meta">
                {meta.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            {actions && <div className="page-hero__actions">{actions}</div>}
            {children}
          </div>

          {image && (
            <figure className="page-hero__media">
              <span className="img-frame">
                <img
                  src={image}
                  alt={imageAlt ?? ''}
                  width="1200"
                  height="900"
                  loading="eager"
                  fetchPriority="high"
                />
              </span>
              {caption && (
                <figcaption>
                  <span>{caption}</span>
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </section>
  )
}
