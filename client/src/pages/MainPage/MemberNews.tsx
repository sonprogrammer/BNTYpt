import { CalendarDays, ClipboardList, MessageSquareText } from 'lucide-react'
import { format, isSameDay, isToday, isValid, isYesterday } from 'date-fns'
import { useChatRooms } from '../../hooks/useChatRooms'
import { useGetCalendarRecords } from '../../hooks/useGetCalendarRecords'
import { useGetEachMemberNote } from '../../hooks/useGetEachMemberNote'
import { MemberNewsItem } from './MemberNewsItem'
import { StyledNewsList } from './style'

interface Note {
  title: string
  uploadTime: string
}

const loadError = '불러오지 못했어요'

const latest = <T,>(items: T[], getTime: (item: T) => string) =>
  [...items].sort((a, b) => new Date(getTime(b)).getTime() - new Date(getTime(a)).getTime())[0]

const formatDay = (value: string) => {
  const date = new Date(value)
  if (!isValid(date)) return ''
  if (isToday(date)) return '오늘'
  if (isYesterday(date)) return '어제'
  return format(date, 'M월 d일')
}

const describeRecord = (workout: boolean, diet: boolean) => {
  if (workout && diet) return '운동과 식단을 모두 적었어요'
  if (workout) return '운동만 적었어요'
  if (diet) return '식단만 적었어요'
  return '아직 적지 않았어요'
}

export function MemberNews() {
  const notes = useGetEachMemberNote()
  const calendar = useGetCalendarRecords()
  const { chatRooms, isLoading: isChatLoading } = useChatRooms()

  const note = latest<Note>(notes.data ?? [], item => item.uploadTime)
  const room = latest(chatRooms, item => item.updatedAt)
  const records = calendar.data?.calendars.filter(item => isSameDay(new Date(item.date), new Date())) ?? []

  return (
    <StyledNewsList aria-label="최근 소식">
      <MemberNewsItem
        to="/note"
        Icon={ClipboardList}
        label="최근 수업 노트"
        title={notes.isError ? loadError : note?.title ?? '아직 수업 노트가 없어요'}
        side={note && formatDay(note.uploadTime)}
        isPending={notes.isPending}
      />
      <MemberNewsItem
        to={room ? `/chat/${room._id}` : '/chat'}
        Icon={MessageSquareText}
        label={room?.opponentName ? `${room.opponentName} 트레이너` : '채팅'}
        title={room ? room.lastMessage || '새로운 대화가 없습니다.' : '트레이너의 QR을 스캔하면 대화가 열려요'}
        side={room?.unRead ? '새 메시지' : undefined}
        isUnread
        isPending={isChatLoading}
      />
      <MemberNewsItem
        to="/calendar"
        Icon={CalendarDays}
        label="오늘 기록"
        title={calendar.isError ? loadError : describeRecord(records.some(item => item.workout), records.some(item => item.diet))}
        isPending={calendar.isPending}
      />
    </StyledNewsList>
  )
}
