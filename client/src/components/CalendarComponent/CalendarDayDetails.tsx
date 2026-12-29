import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { StyledDayDetails } from './style'

interface CalendarDayDetailsProps {
  date: Date
  workout?: string
  diet?: string
}

export function CalendarDayDetails({ date, workout, diet }: CalendarDayDetailsProps) {
  return (
    <StyledDayDetails aria-label="선택한 날의 기록">
      <h2>{format(date, 'M월 d일 EEEE', { locale: ko })}</h2>
      <h3>운동</h3>
      <p className={workout ? undefined : 'empty'}>{workout || '기록된 운동이 없어요.'}</p>
      <h3>식단</h3>
      <p className={diet ? undefined : 'empty'}>{diet || '기록된 식단이 없어요.'}</p>
    </StyledDayDetails>
  )
}
