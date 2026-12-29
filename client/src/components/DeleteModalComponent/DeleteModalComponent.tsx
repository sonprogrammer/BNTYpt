import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'
import { StyledModalActions } from './style'

interface DeleteModalProps {
  title: string
  description: string
  isDeleting: boolean
  onConfirm: () => void
  onCancel: () => void
}

const DeleteModal = ({ title, description, isDeleting, onConfirm, onCancel }: DeleteModalProps) => (
  <Sheet
    open
    title={title}
    layout="dialog"
    description={description}
    onClose={onCancel}
    actions={(
      <StyledModalActions>
        <Button variant="quiet" onClick={onCancel}>취소</Button>
        <Button disabled={isDeleting} onClick={onConfirm}>{isDeleting ? '삭제하는 중' : '삭제'}</Button>
      </StyledModalActions>
    )}
  />
)

export default DeleteModal
