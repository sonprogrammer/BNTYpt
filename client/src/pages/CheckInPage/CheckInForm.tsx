import { format, formatDistanceToNowStrict } from 'date-fns'
import { ko } from 'date-fns/locale'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { isRecentCheckInError, useCheckIn } from '../../hooks/useCheckIn'
import { useConnectTrainer } from '../../hooks/useConnectTrainer'
import type { CheckInInfo } from '../../hooks/useGetCheckIn'
import { CheckInCard, CheckInRow } from './CheckInCard'

interface CheckInFormProps {
  trainerId: string
  info: CheckInInfo
  onRefresh: () => void
  onHome: () => void
}

const formatDate = (date: Date) => format(date, 'M월 d일 EEEE a h:mm', { locale: ko })

const formatRecent = (value: string) => {
  const date = Math.min(new Date(value).getTime(), Date.now())
  return `${formatDistanceToNowStrict(date, { addSuffix: true, locale: ko })} (${format(date, 'a h:mm', { locale: ko })})`
}

export function CheckInForm({ trainerId, info, onRefresh, onHome }: CheckInFormProps) {
  const { trainerName, isConnected, ptCount, recentCheckInAt } = info
  const navigate = useNavigate()
  const checkIn = useCheckIn()
  const connect = useConnectTrainer()

  const trainerRow: CheckInRow = { label: '트레이너', value: trainerName }
  const recentRows: CheckInRow[] = recentCheckInAt
    ? [{ label: '마지막 체크인', value: formatRecent(recentCheckInAt), type: 'recent' }]
    : []

  const handleCheckIn = () => {
    checkIn.mutate({ trainerId, confirmedCheckInAt: recentCheckInAt }, {
      onError: error => {
        console.error('체크인 실패', error)
        if (!isRecentCheckInError(error)) toast.error('차감하지 못했어요. 남은 횟수를 확인하고 다시 시도해 주세요.')
        onRefresh()
      },
    })
  }

  const handleConnect = () => {
    connect.mutate(trainerId, {
      onError: error => {
        console.error('트레이너 연결 실패', error)
        toast.error('연결하지 못했어요. 다시 시도해 주세요.')
      },
    })
  }

  if (checkIn.data) {
    return (
      <CheckInCard
        isDone
        title="체크인했어요"
        description="즐겁게 운동하세요."
        rows={[
          trainerRow,
          { label: '날짜', value: formatDate(new Date(checkIn.data.checkedInAt)) },
          { label: '남은 횟수', value: `${checkIn.data.ptCount}회`, type: 'count' },
        ]}
      >
        <Button variant="secondary" onClick={onHome}>홈으로</Button>
      </CheckInCard>
    )
  }

  if (connect.data) {
    return (
      <CheckInCard
        isDone
        title="트레이너와 연결했어요"
        description="다음부터 QR을 찍으면 PT를 차감할 수 있어요."
        rows={[trainerRow]}
      >
        <Button variant="secondary" onClick={onHome}>홈으로</Button>
      </CheckInCard>
    )
  }

  if (!isConnected) {
    return (
      <CheckInCard
        title="트레이너와 연결할까요?"
        description="처음 만난 트레이너예요. 연결만 하고 PT는 차감하지 않아요."
        rows={[trainerRow]}
      >
        <Button disabled={connect.isPending} onClick={handleConnect}>
          {connect.isPending ? '연결하고 있어요' : '연결하기'}
        </Button>
        <Button variant="quiet" onClick={onHome}>홈으로</Button>
      </CheckInCard>
    )
  }

  if (ptCount < 1) {
    return (
      <CheckInCard
        title="남은 PT가 없어요"
        description="트레이너에게 PT 추가를 요청해 주세요."
        rows={[...recentRows, trainerRow]}
      >
        <Button onClick={() => navigate('/chat', { replace: true })}>채팅으로 가기</Button>
        <Button variant="quiet" onClick={onHome}>홈으로</Button>
      </CheckInCard>
    )
  }

  const nextCountRow: CheckInRow = { label: '남는 횟수', value: `${ptCount - 1}회`, type: 'count' }

  return recentCheckInAt ? (
    <CheckInCard
      title="한 번 더 차감할까요?"
      description="3시간 안에 이미 체크인했어요."
      rows={[...recentRows, trainerRow, { label: '차감', value: 'PT 1회' }, nextCountRow]}
    >
      <Button disabled={checkIn.isPending} onClick={handleCheckIn}>
        {checkIn.isPending ? '차감하고 있어요' : '한 번 더 차감'}
      </Button>
      <Button variant="quiet" onClick={onHome}>홈으로</Button>
    </CheckInCard>
  ) : (
    <CheckInCard
      title="수업 체크인"
      description="내용을 확인하고 눌러 주세요."
      rows={[trainerRow, { label: '날짜', value: formatDate(new Date()) }, { label: '차감', value: 'PT 1회' }, nextCountRow]}
    >
      <Button disabled={checkIn.isPending} onClick={handleCheckIn}>
        {checkIn.isPending ? '차감하고 있어요' : 'PT 1회 차감'}
      </Button>
    </CheckInCard>
  )
}
