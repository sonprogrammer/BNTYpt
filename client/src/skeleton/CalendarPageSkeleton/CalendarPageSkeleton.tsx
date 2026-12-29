import { PageHeading } from '../../components/ui/PageHeading'
import { StyledActionSkeleton } from '../style'
import { DayDetailsSkeleton } from './DayDetailsSkeleton'
import { MonthSkeleton } from './MonthSkeleton'
import { StyledCalendarSkeleton } from './style'

const CalendarPageSkeleton = () => {
  return (
    <>
      <PageHeading title="운동·식단 기록" action={<StyledActionSkeleton />} />
      <StyledCalendarSkeleton role="status" aria-label="기록을 불러오는 중">
        <MonthSkeleton />
        <DayDetailsSkeleton />
      </StyledCalendarSkeleton>
    </>
  )
}

export default CalendarPageSkeleton
