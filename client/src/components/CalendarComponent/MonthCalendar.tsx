import { format, isSameDay, isToday } from 'date-fns'
import { ko } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { StyledMonthCalendar } from './style'

const weekdays = ['일', '월', '화', '수', '목', '금', '토']

interface MonthCalendarProps {
  month: Date
  days: Date[]
  leadingEmptyDays: number
  selectedDate: Date
  records: Record<string, { workout?: string; diet?: string }>
  onPreviousMonth: () => void
  onNextMonth: () => void
  onSelectDate: (date: Date) => void
}

export function MonthCalendar({
  month, days, leadingEmptyDays, selectedDate, records, onPreviousMonth, onNextMonth, onSelectDate,
}: MonthCalendarProps) {
  return (
    <StyledMonthCalendar aria-labelledby="calendar-month">
      <div className="header">
        <button type="button" aria-label="이전 달" onClick={onPreviousMonth}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <h2 id="calendar-month">{format(month, 'yyyy년 M월')}</h2>
        <button type="button" aria-label="다음 달" onClick={onNextMonth}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="days">
        {weekdays.map(day => (
          <span key={day} className="weekday">{day}</span>
        ))}
        {Array.from({ length: leadingEmptyDays }, (_, index) => (
          <span key={index} aria-hidden="true" />
        ))}
        {days.map(day => {
          const date = format(day, 'yyyy-MM-dd')
          const record = records[date]
          const activities = [record?.workout && '운동', record?.diet && '식단'].filter(Boolean).join('·')
          const dateLabel = format(day, 'yyyy년 M월 d일 EEEE', { locale: ko })

          return (
            <button
              key={date}
              type="button"
              aria-label={activities ? `${dateLabel}, ${activities} 기록` : dateLabel}
              aria-current={isToday(day) ? 'date' : undefined}
              aria-pressed={isSameDay(day, selectedDate)}
              onClick={() => onSelectDate(day)}
              className="day"
            >
              <span className="number">{format(day, 'd')}</span>
              <span aria-hidden="true" className="marks">
                {record?.workout && <span className="mark workout" />}
                {record?.diet && <span className="mark diet" />}
              </span>
            </button>
          )
        })}
      </div>

      <ul aria-label="기록 표시 범례" className="legend">
        <li>
          <span aria-hidden="true" className="mark workout" />
          운동
        </li>
        <li>
          <span aria-hidden="true" className="mark diet" />
          식단
        </li>
      </ul>
    </StyledMonthCalendar>
  )
}
