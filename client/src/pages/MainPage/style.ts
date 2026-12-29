import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledMemberHome = styled.section`
  ${tw`mx-auto flex w-full max-w-[720px] flex-col gap-3 px-4 pb-6 pt-4 sm:max-w-[784px] sm:gap-4 sm:px-8 sm:pb-10 sm:pt-6 lg:max-w-[1000px] lg:px-10 lg:py-7`}
`

export const StyledPtCard = styled.div`
  ${tw`flex flex-col gap-6 rounded-3xl bg-primary px-5 pb-5 pt-6 text-white sm:grid sm:items-end sm:p-8 lg:p-9`}

  @media (min-width: 640px) {
    grid-template-columns: minmax(0, 1fr) 264px;

    h1,
    .empty {
      grid-column: 1 / -1;
    }
  }

  h1 {
    ${tw`text-[22px] font-bold leading-snug sm:text-[28px]`}
  }

  button {
    ${tw`min-h-14`}
  }

  .empty {
    ${tw`text-body`}
  }

  .empty a {
    ${tw`flex min-h-11 w-fit items-center font-bold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
  }
`

export const StyledPtCount = styled.output<{ $long: boolean }>`
  ${tw`flex items-baseline gap-3 sm:gap-4`}
  margin-left: -6px;

  .number {
    ${tw`font-extrabold`}
    font-size: ${({ $long }) => ($long ? '136px' : '196px')};
    line-height: 0.92;
    letter-spacing: -0.06em;
  }

  .unit {
    ${tw`text-[40px] font-bold leading-none`}
  }

  .failed {
    ${tw`ml-1.5 py-6 text-[26px] font-bold leading-snug`}
  }

  .pending {
    ${tw`ml-1.5 block w-[200px] animate-pulse rounded-2xl bg-white/20 motion-reduce:animate-none`}
    height: 180px;
  }

  @media (min-width: 640px) {
    .number {
      font-size: ${({ $long }) => ($long ? '168px' : '240px')};
    }

    .pending {
      height: 220px;
    }
  }
`

export const StyledNewsList = styled.ul`
  ${tw`rounded-3xl bg-surface px-3 py-1.5 sm:px-5 sm:py-2 lg:px-7`}

  a {
    ${tw`flex min-h-[74px] items-center gap-3.5 rounded-2xl px-1.5 sm:min-h-[88px] sm:gap-4 sm:px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk`}
  }

  .icon {
    ${tw`grid h-[46px] w-[46px] shrink-0 place-items-center rounded-xl bg-raised sm:h-[52px] sm:w-[52px]`}
  }

  .content {
    ${tw`flex min-w-0 flex-1 flex-col`}
  }

  .label {
    ${tw`truncate text-small text-chalk-muted sm:text-base`}
  }

  .title {
    ${tw`truncate font-semibold sm:text-lg`}
  }

  a:hover .title {
    ${tw`underline underline-offset-4`}
  }

  .pending {
    ${tw`mt-1 h-5 w-3/5 animate-pulse rounded bg-raised motion-reduce:animate-none`}
  }

  .side {
    ${tw`shrink-0 text-small text-chalk-muted sm:text-base`}
  }

  .side.unread {
    ${tw`font-semibold text-accent`}
  }
`

export const StyledTrainerHome = styled.section`
  ${tw`mx-auto flex min-h-full w-full max-w-[720px] items-center px-4 pb-4 pt-4 sm:max-w-[624px] sm:px-8 sm:py-6 lg:max-w-[1000px] lg:px-10`}

  .card {
    ${tw`flex w-full flex-col items-center gap-6 rounded-3xl bg-surface px-5 pb-5 pt-7 text-center sm:gap-8 sm:px-10 sm:py-11 lg:grid lg:gap-x-14 lg:gap-y-7 lg:p-14 lg:text-left`}
  }

  h1 {
    ${tw`text-[22px] font-bold leading-snug sm:text-[28px] lg:text-[36px] lg:font-extrabold`}
  }

  .guide {
    ${tw`mt-1 text-body text-chalk-muted sm:mt-2 sm:text-lg`}
  }

  .guide span {
    ${tw`block`}
  }

  .action {
    ${tw`min-h-14 w-full max-w-[360px] lg:max-w-[280px]`}
  }

  @media (min-width: 1024px) {
    .card {
      grid-template: 'intro qr' 1fr 'action qr' 1fr / minmax(0, 1fr) auto;
    }

    .intro {
      grid-area: intro;
      align-self: end;
    }

    .qr {
      grid-area: qr;
    }

    .action {
      grid-area: action;
      align-self: start;
    }
  }
`
