import { ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { StyledTrainerHome } from './style'

interface TrainerHomeProps {
  name: string | null
  qrCode: ReactNode
  isPtSheetOpen: boolean
  onAddPt: () => void
}

export function TrainerHome({ name, qrCode, isPtSheetOpen, onAddPt }: TrainerHomeProps) {
  return (
    <StyledTrainerHome>
      <div className="card">
        <div className="intro">
          <h1>{name ? `${name} 트레이너님` : '트레이너님'}</h1>
          <p className="guide">
            <span>회원이 이 QR을 스캔하면 PT 1회가 차감돼요.</span>
            <span>처음 스캔하는 회원은 바로 연결돼요.</span>
          </p>
        </div>
        <div className="qr">{qrCode}</div>
        <Button variant={isPtSheetOpen ? 'secondary' : 'primary'} className="action" onClick={onAddPt}>
          <Plus size={20} aria-hidden="true" />
          PT 횟수 추가
        </Button>
      </div>
    </StyledTrainerHome>
  )
}
