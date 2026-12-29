import { StyledTrainerHomeSkeleton } from './style'

export function TrainerHomeSkeleton() {
  return (
    <StyledTrainerHomeSkeleton role="status" aria-label="홈을 불러오는 중">
      <div className="card">
        <div className="intro">
          <div className="name" />
          <div className="text" />
        </div>
        <div className="qr" />
        <div className="action" />
      </div>
    </StyledTrainerHomeSkeleton>
  )
}
