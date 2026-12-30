import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledCheckIn = styled.section`
  ${tw`mx-auto flex min-h-full w-full max-w-[512px] items-center p-4 sm:py-8`}

  .card {
    ${tw`w-full rounded-3xl bg-surface px-5 pb-5 pt-7 sm:p-8`}
  }

  .mark {
    ${tw`mb-4 grid h-[60px] w-[60px] place-items-center rounded-full bg-ok text-bg`}
  }

  h1 {
    ${tw`text-[26px] font-bold leading-tight`}
  }

  .description {
    ${tw`mt-1 text-body text-chalk-muted`}
  }

  dl {
    ${tw`mt-5 border-t border-line-strong`}
  }

  dl div {
    ${tw`flex items-center justify-between gap-4 border-b border-line py-3.5`}
  }

  dt {
    ${tw`shrink-0 text-chalk-muted`}
  }

  dd {
    ${tw`min-w-0 text-right font-semibold`}
  }

  .count {
    ${tw`text-[20px] font-bold leading-tight`}
  }

  .recent {
    ${tw`text-accent`}
  }

  .actions {
    ${tw`mt-7 grid gap-2`}
  }

  .actions button {
    ${tw`min-h-14 w-full`}
  }
`
