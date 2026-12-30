import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { StyledDayDetails } from './style'

interface CalendarDayDetailsProps {
  date: Date
  workout?: string
  diet?: string
  isPending: boolean
  isError: boolean
}

export function CalendarDayDetails({ date, workout, diet, isPending, isError }: CalendarDayDetailsProps) {
  return (
    <StyledDayDetails aria-label="선택한 날의 기록">
      <h2>{format(date, 'M월 d일 EEEE', { locale: ko })}</h2>
      {isPending ? (
        <p role="status" className="empty">기록을 불러오고 있어요.</p>
      ) : isError ? (
        <p role="alert" className="empty">기록을 불러오지 못했어요. 잠시 후 다시 방문해 주세요.</p>
      ) : (
        <>
          <h3>운동</h3>
          <p className={workout ? undefined : 'empty'}>{workout || '기록된 운동이 없어요.'}</p>
          <h3>식단</h3>
          <p className={diet ? undefined : 'empty'}>{diet || '기록된 식단이 없어요.'}</p>
        </>
      )}
    </StyledDayDetails>
  )
}
