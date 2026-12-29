import styled from 'styled-components'
import tw from 'twin.macro'
import { StyledCalendarLayout, StyledDayDetails, StyledMonthCalendar } from '../../components/CalendarComponent/style'

export const StyledCalendarSkeleton = styled(StyledCalendarLayout)`
  ${tw`animate-pulse motion-reduce:animate-none`}
`

export const StyledMonth = styled(StyledMonthCalendar)`
  .month {
    ${tw`mx-auto mb-[22px] mt-2.5 h-6 w-32 rounded bg-raised`}
  }

  .weekdays {
    ${tw`mx-2 mb-2 h-[21px] rounded bg-raised`}
  }

  .cell {
    ${tw`mx-1 h-12 rounded-xl bg-raised lg:h-[60px]`}
  }
`

export const StyledDetails = styled(StyledDayDetails)`
  .title {
    ${tw`h-7 w-40 rounded bg-raised`}
  }

  .label {
    ${tw`mt-5 h-6 w-12 rounded bg-raised`}
  }

  .text {
    ${tw`mt-2 h-12 rounded bg-raised`}
  }
`
