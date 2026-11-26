import { ArrowUpRight, Download, FileText } from 'lucide-react'
import type { Catalogue } from '../data/content'

export function CatalogueCard({ catalogue }: { catalogue: Catalogue }) {
  return (
    <article className="catalogue-card">
      <a
        href={catalogue.file}
        className="catalogue-card__cover"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${catalogue.title} (PDF, ${catalogue.size})`}
      >
        <img
          src={catalogue.cover}
          alt={`${catalogue.title} cover`}
          width="300"
          height="400"
          loading="lazy"
        />
      </a>
      <div className="catalogue-card__meta">
        <span>{catalogue.category}</span>
        <span>PDF · {catalogue.size}</span>
      </div>
      <h3>{catalogue.title}</h3>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 'auto' }}>
        <a
          className="catalogue-card__link"
          href={catalogue.file}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FileText size={14} aria-hidden="true" />
          View PDF
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a
          className="catalogue-card__link"
          href={catalogue.file}
          download
          aria-label={`Download ${catalogue.title} (PDF, ${catalogue.size})`}
        >
          <Download size={14} aria-hidden="true" />
          Download
        </a>
      </div>
    </article>
  )
}
