import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledNotMember = styled.div`
  ${tw`flex flex-col items-center justify-center p-6 text-center text-lg text-chalk-muted`}
  min-height: 50dvh;
  text-wrap: balance;
`

export const StyledContainer = styled.button`
  ${tw`relative flex min-h-[88px] w-full items-center gap-4 rounded-lg px-3 py-3 text-left transition-colors duration-[160ms] ease-out hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk motion-reduce:transition-none sm:min-h-24`}
  outline-offset: -2px;

  & + &::before {
    ${tw`absolute inset-x-3 top-0 h-px bg-line`}
    content: '';
  }

  &:hover::before,
  &:hover + &::before {
    ${tw`bg-transparent`}
  }
`

export const StyledProfile = styled.div`
  ${tw`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-raised text-xl font-bold`}
`

export const StyledContent = styled.div`
  ${tw`flex min-w-0 flex-1 flex-col gap-0.5`}

  .top-row {
    ${tw`flex min-w-0 items-baseline justify-between gap-3`}
  }

  h2 {
    ${tw`min-w-0 truncate text-lg font-semibold`}
  }

  h2.unread {
    ${tw`font-bold`}
  }

  time {
    ${tw`shrink-0 text-small text-chalk-muted`}
  }
`

export const LastMsgWrapper = styled.div`
  ${tw`flex min-w-0 items-center justify-between gap-3`}

  .msg-text {
    ${tw`min-w-0 truncate text-body text-chalk-muted`}
  }

  .msg-text.unread {
    ${tw`font-semibold text-chalk`}
  }
`

export const UnreadBadge = styled.span`
  ${tw`inline-flex shrink-0 items-center gap-1.5 text-small font-semibold text-accent`}

  span {
    ${tw`h-1.5 w-1.5 rounded-full bg-accent`}
  }
`

export const StyledListSkeleton = styled.div`
  ${tw`animate-pulse motion-reduce:animate-none`}

  .row {
    ${tw`relative flex min-h-[88px] items-center gap-4 px-3 py-3 sm:min-h-24`}
  }

  .row + .row::before {
    ${tw`absolute inset-x-3 top-0 h-px bg-line`}
    content: '';
  }

  .profile {
    ${tw`h-[52px] w-[52px] shrink-0 rounded-xl bg-raised`}
  }

  .lines {
    ${tw`flex min-w-0 flex-1 flex-col gap-2`}
  }

  .name {
    ${tw`h-5 w-24 rounded bg-raised`}
  }

  .message {
    ${tw`h-5 w-4/5 rounded bg-surface`}
  }
`
