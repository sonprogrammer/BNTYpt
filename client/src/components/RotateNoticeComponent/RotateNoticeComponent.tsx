import { Smartphone } from 'lucide-react'
import { StyledRotateNotice } from './style'

const RotateNoticeComponent = () => (
  <StyledRotateNotice>
    <Smartphone size={40} aria-hidden="true" />
    <p className="title">휴대폰을 세로로 돌려 주세요</p>
    <p className="text">BNTY는 세로 화면에 맞춰져 있어요.</p>
  </StyledRotateNotice>
)

export default RotateNoticeComponent
