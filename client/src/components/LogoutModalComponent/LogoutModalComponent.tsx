import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'

interface LogoutModalProps {
  open: boolean
  onConfirm: () => void
  onCancel: () => void
}

const LogoutModal = ({ open, onConfirm, onCancel }: LogoutModalProps) => (
  <Sheet
    open={open}
    title="로그아웃할까요?"
    layout="dialog"
    description="앱을 다시 이용하려면 로그인해야 해요."
    onClose={onCancel}
    actions={(
      <div className="grid grid-cols-2 gap-2">
        <Button variant="quiet" onClick={onCancel}>취소</Button>
        <Button onClick={onConfirm}>로그아웃</Button>
      </div>
    )}
  />
)

export default LogoutModal
