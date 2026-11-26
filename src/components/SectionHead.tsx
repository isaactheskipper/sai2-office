import type { ReactNode } from 'react'

type SectionHeadProps = {
  index: string
  eyebrow: string
  title: string
  intro?: string
  action?: ReactNode
  id?: string
}

export function SectionHead({ index, eyebrow, title, intro, action, id }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div className="section-head__meta">
        <span className="section-index">{index}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-head__title">
        <h2 id={id}>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {action && <div className="section-head__action">{action}</div>}
    </div>
  )
}
