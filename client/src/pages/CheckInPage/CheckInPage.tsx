import { useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useRecoilValue } from 'recoil'
import { Button } from '../../components/ui/Button'
import { useGetCheckIn } from '../../hooks/useGetCheckIn'
import { CheckInPageSkeleton } from '../../skeleton'
import { userState } from '../../state/userState'
import { clearReturnPath } from '../../utils/checkIn'
import { CheckInCard } from './CheckInCard'
import { CheckInForm } from './CheckInForm'

const isWrongQrError = (error: unknown) =>
  axios.isAxiosError(error) && (error.response?.status === 400 || error.response?.status === 404)

const CheckInPage = () => {
  const [searchParams] = useSearchParams()
  const trainerId = searchParams.get('trainer') ?? ''
  const { role } = useRecoilValue(userState)
  const navigate = useNavigate()
  const { data, error, isPending, isFetching, refetch } = useGetCheckIn(trainerId, role === 'member' && !!trainerId)

  useEffect(clearReturnPath, [])

  const goHome = () => navigate('/browse', { replace: true })

  if (role !== 'member') {
    return (
      <CheckInCard title="회원만 체크인할 수 있어요" description="지금은 트레이너 계정이에요. 회원 계정으로 로그인하고 QR을 다시 찍어 주세요.">
        <Button variant="secondary" onClick={goHome}>홈으로</Button>
      </CheckInCard>
    )
  }

  if (!trainerId || isWrongQrError(error)) {
    return (
      <CheckInCard title="체크인할 수 없는 QR이에요" description="트레이너 화면에 있는 QR을 다시 찍어 주세요.">
        <Button variant="secondary" onClick={goHome}>홈으로</Button>
      </CheckInCard>
    )
  }

  if (isPending) return <CheckInPageSkeleton />

  if (!data) {
    return (
      <CheckInCard title="체크인 정보를 불러오지 못했어요" description="PT는 차감하지 않았어요. 인터넷 연결을 확인하고 다시 시도해 주세요.">
        <Button disabled={isFetching} onClick={() => refetch()}>
          {isFetching ? '불러오고 있어요' : '다시 시도'}
        </Button>
        <Button variant="quiet" onClick={goHome}>홈으로</Button>
      </CheckInCard>
    )
  }

  return <CheckInForm key={trainerId} trainerId={trainerId} info={data} onRefresh={refetch} onHome={goHome} />
}

export default CheckInPage
