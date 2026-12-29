import { StyledMemberHomeSkeleton } from './style'

export function MemberHomeSkeleton() {
  return (
    <StyledMemberHomeSkeleton role="status" aria-label="홈을 불러오는 중">
      <div className="pt" />
      <div className="news" />
    </StyledMemberHomeSkeleton>
  )
}
