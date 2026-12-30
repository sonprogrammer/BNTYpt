import type { CameraError } from '../../hooks/useQrCheckIn'
import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'
import { StyledCameraGuide } from './style'

interface CameraErrorSheetProps {
  error: CameraError
  onRetry: () => void
  onClose: () => void
}

const getSettingStep = () => {
  if (/iPhone|iPad/.test(navigator.userAgent)) {
    return '묻지 않으면 설정 앱에서 지금 쓰는 브라우저(Safari, Chrome 등)를 찾아 카메라를 허용해 주세요.'
  }
  if (/Android/.test(navigator.userAgent)) {
    return `묻지 않으면 Chrome 오른쪽 위 ⋮ → 설정 → 사이트 설정 → 카메라에서 ${window.location.host}을 허용해 주세요.`
  }
  return '묻지 않으면 브라우저의 사이트 설정에서 카메라를 허용해 주세요.'
}

const getGuide = (error: CameraError) => {
  if (error === 'denied') {
    return {
      title: '카메라 권한이 필요해요',
      steps: [
        '다시 시도를 누르고, 카메라를 쓸지 물으면 허용을 눌러 주세요.',
        getSettingStep(),
        '설정을 바꿨다면 BNTY를 닫았다가 다시 열어 주세요.',
      ],
    }
  }
  return {
    title: '카메라를 켤 수 없어요',
    steps: [
      '인터넷 연결을 확인해 주세요.',
      '카메라를 쓰고 있는 다른 앱이 있으면 닫고 다시 시도해 주세요.',
      '카카오톡 같은 앱 안에서 열었다면 Safari나 Chrome에서 BNTY를 열어 주세요.',
      '그래도 안 되면 BNTY를 닫았다가 다시 열어 주세요.',
    ],
  }
}

export function CameraErrorSheet({ error, onRetry, onClose }: CameraErrorSheetProps) {
  const { title, steps } = getGuide(error)

  return (
    <Sheet
      open
      title={title}
      description="QR을 스캔하려면 카메라를 켜야 해요."
      onClose={onClose}
      actions={<Button className="w-full" onClick={onRetry}>다시 시도</Button>}
    >
      <StyledCameraGuide>
        {steps.map(step => <li key={step}>{step}</li>)}
      </StyledCameraGuide>
    </Sheet>
  )
}
