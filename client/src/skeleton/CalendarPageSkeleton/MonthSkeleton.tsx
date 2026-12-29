import { StyledMonth } from './style'

const days = Array.from({ length: 35 }, (_, index) => index)

export function MonthSkeleton() {
  return (
    <StyledMonth>
      <div className="month" />
      <div className="weekdays" />
      <div className="days">
        {days.map(day => (
          <div key={day} className="cell" />
        ))}
      </div>
    </StyledMonth>
  )
}
