import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledOfflineScreen = styled.div`
  ${tw`fixed inset-0 flex flex-col items-center justify-center bg-bg px-4 text-center text-chalk`}
  z-index: 9000;

  .title {
    ${tw`mt-4 text-heading`}
  }

  .text {
    ${tw`mt-1 text-body text-chalk-muted`}
  }

  button {
    ${tw`mt-6`}
  }
`

export const StyledOfflineBar = styled.div`
  ${tw`fixed inset-x-0 top-0 flex items-center justify-center gap-2 bg-raised px-4 text-body font-semibold text-chalk`}
  z-index: 9000;
  min-height: calc(64px + env(safe-area-inset-top));
  padding-top: env(safe-area-inset-top);
`
