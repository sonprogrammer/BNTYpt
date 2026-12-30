import { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { StyledCheckIn } from './style'

export interface CheckInRow {
  label: string
  value: string
  type?: 'count' | 'recent'
}

interface CheckInCardProps {
  title: string
  description: string
  rows?: CheckInRow[]
  isDone?: boolean
  children: ReactNode
}

export function CheckInCard({ title, description, rows = [], isDone = false, children }: CheckInCardProps) {
  return (
    <StyledCheckIn aria-live="polite">
      <div className="card">
        {isDone && <span className="mark"><Check size={32} aria-hidden="true" /></span>}
        <h1>{title}</h1>
        <p className="description">{description}</p>
        {rows.length > 0 && (
          <dl>
            {rows.map(({ label, value, type }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className={type}>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="actions">{children}</div>
      </div>
    </StyledCheckIn>
  )
}
