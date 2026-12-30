import { useEffect } from 'react'
import { useRecoilValue } from 'recoil'
import { WifiOff } from 'lucide-react'
import { useIsOnline } from '../../hooks/useIsOnline'
import { isConnectionFailedState } from '../../state/userState'
import { Button } from '../ui/Button'
import { StyledOfflineBar, StyledOfflineScreen } from './style'

const reload = () => window.location.reload()

const OfflineNoticeComponent = () => {
  const isOnline = useIsOnline()
  const isConnectionFailed = useRecoilValue(isConnectionFailedState)

  useEffect(() => {
    if (!isConnectionFailed) return
    window.addEventListener('online', reload)
    return () => window.removeEventListener('online', reload)
  }, [isConnectionFailed])

  if (isConnectionFailed) {
    return (
      <StyledOfflineScreen role="alert">
        <WifiOff size={40} aria-hidden="true" />
        <p className="title">인터넷에 연결하지 못했어요</p>
        <p className="text">연결을 확인하고 다시 시도해 주세요.</p>
        <Button onClick={reload}>다시 시도</Button>
      </StyledOfflineScreen>
    )
  }

  if (isOnline) return null

  return (
    <StyledOfflineBar role="status">
      <WifiOff size={20} aria-hidden="true" />
      인터넷 연결이 끊겼어요
    </StyledOfflineBar>
  )
}

export default OfflineNoticeComponent
