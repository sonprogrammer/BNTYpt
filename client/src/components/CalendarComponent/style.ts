import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledCalendarLayout = styled.div`
  ${tw`grid w-full items-start gap-3.5 px-4 pb-8 pt-2 sm:gap-5 sm:px-8 sm:pb-10`}

  @media (min-width: 768px) {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  }
`

export const StyledMonthCalendar = styled.section`
  ${tw`min-w-0 rounded-3xl bg-surface px-2 pb-5 pt-3 sm:px-4 sm:pb-6 sm:pt-4 lg:px-6 lg:pt-5`}

  .header {
    ${tw`mb-3 flex items-center justify-between`}
  }

  .header h2 {
    ${tw`text-heading`}
  }

  .header button {
    ${tw`flex h-11 w-11 items-center justify-center rounded-xl text-chalk-muted transition-colors duration-[160ms] ease-out hover:bg-raised hover:text-chalk focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk motion-reduce:transition-none`}
  }

  .days {
    ${tw`grid grid-cols-7 gap-y-1`}
  }

  .weekday {
    ${tw`pb-2 text-center text-small text-chalk-muted`}
  }

  .day {
    ${tw`flex h-12 w-full flex-col items-center justify-center gap-1.5 rounded-xl text-chalk transition-colors duration-[160ms] ease-out hover:bg-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk motion-reduce:transition-none lg:h-[60px]`}
    outline-offset: -2px;
  }

  .number {
    ${tw`text-base font-semibold leading-none tabular-nums lg:text-lg lg:leading-none`}
  }

  .marks {
    ${tw`flex h-1.5 gap-1`}
  }

  .mark {
    ${tw`h-1.5 w-1.5 rounded-full`}
  }

  .workout {
    ${tw`bg-accent`}
  }

  .diet {
    ${tw`bg-diet`}
  }

  .day[aria-current='date'] {
    ${tw`text-accent`}
  }

  .day[aria-pressed='true'] {
    ${tw`bg-chalk text-bg`}
  }

  .day[aria-pressed='true'] .mark {
    ${tw`bg-bg`}
  }

  .legend {
    ${tw`mt-4 flex justify-center gap-4 text-small text-chalk-muted`}
  }

  .legend li {
    ${tw`flex items-center gap-2`}
  }

  .legend .mark {
    ${tw`h-2 w-2`}
  }
`

export const StyledDayDetails = styled.section`
  ${tw`min-w-0 rounded-3xl bg-surface p-5 sm:p-6 lg:p-8`}

  h2 {
    ${tw`text-heading lg:text-2xl lg:font-bold`}
  }

  h3 {
    ${tw`mt-5 text-body font-bold lg:text-lg lg:font-bold`}
  }

  p {
    ${tw`mt-1 whitespace-pre-wrap text-body text-chalk`}
  }

  .empty {
    ${tw`text-chalk-muted`}
  }
`
