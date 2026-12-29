import { StyledDetails } from './style'

export function DayDetailsSkeleton() {
  return (
    <StyledDetails>
      <div className="title" />
      <div className="label" />
      <div className="text" />
      <div className="label" />
      <div className="text" />
    </StyledDetails>
  )
}
