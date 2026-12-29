import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'
import { StyledModalActions } from './style'

interface DeletePhotoModalProps {
  photoCount: number
  isDeleting: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function DeletePhotoModal({ photoCount, isDeleting, onConfirm, onCancel }: DeletePhotoModalProps) {
  return (
    <Sheet
      open
      layout="dialog"
      title={photoCount > 1 ? `사진 ${photoCount}장을 삭제할까요?` : '사진을 삭제할까요?'}
      description="삭제한 사진은 되돌릴 수 없어요."
      onClose={onCancel}
      actions={(
        <StyledModalActions>
          <Button variant="quiet" onClick={onCancel}>취소</Button>
          <Button disabled={isDeleting} onClick={onConfirm}>{isDeleting ? '삭제하는 중' : '삭제'}</Button>
        </StyledModalActions>
      )}
    />
  )
}
