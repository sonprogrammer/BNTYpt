import toast from 'react-hot-toast'
import { Button } from '../ui/Button'
import { StyledUpdateNotice } from './style'

const UpdateNoticeComponent = ({ registration }: { registration: ServiceWorkerRegistration }) => {
  const handleUpdate = () => {
    navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload())
    registration.waiting?.postMessage({ type: 'SKIP_WAITING' })
  }

  return (
    <StyledUpdateNotice>
      새 버전이 있어요
      <Button onClick={handleUpdate}>새로고침</Button>
    </StyledUpdateNotice>
  )
}

export const showUpdateNotice = (registration: ServiceWorkerRegistration) => {
  toast(<UpdateNoticeComponent registration={registration} />, { id: 'app-update', duration: Infinity })
}
