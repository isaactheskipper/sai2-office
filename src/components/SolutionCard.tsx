import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Solution } from '../data/content'

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <article className={`solution-card solution-card--${solution.variant}`}>
      <Link
        to={`/solutions/${solution.slug}`}
        className="solution-card__link"
        aria-label={`${solution.title} — ${solution.short}`}
      >
        <div className="solution-card__media">
          <img
            src={solution.image}
            alt={solution.imageAlt}
            width="632"
            height="750"
            loading="lazy"
          />
        </div>
        <div className="solution-card__body">
          <span className="solution-card__index">{solution.index}</span>
          <h3>{solution.title}</h3>
          <p>{solution.description}</p>
          <span className="solution-card__cta">
            Explore solution
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}
