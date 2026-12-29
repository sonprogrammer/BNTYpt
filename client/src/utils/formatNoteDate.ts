import { format, isThisYear, isValid } from 'date-fns'
import { ko } from 'date-fns/locale'

export const formatNoteDate = (value: string) => {
  const date = new Date(value)
  if (!isValid(date)) return '날짜 미상'
  return format(date, isThisYear(date) ? 'M월 d일 EEEE' : 'yyyy년 M월 d일 EEEE', { locale: ko })
}
