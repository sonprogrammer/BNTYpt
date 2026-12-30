import { StyledCheckInSkeleton } from './style'

const CheckInPageSkeleton = () => (
  <StyledCheckInSkeleton role="status" aria-label="체크인 정보를 불러오는 중">
    <div className="card" />
  </StyledCheckInSkeleton>
)

export default CheckInPageSkeleton
