import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledRotateNotice = styled.div`
  ${tw`fixed inset-0 hidden flex-col items-center justify-center bg-bg px-4 text-center text-chalk`}
  z-index: 10000;

  @media (orientation: landscape) and (pointer: coarse) and (min-width: 560px) and (max-width: 1023px) and (max-height: 500px) {
    display: flex;
  }

  .title {
    ${tw`mt-4 text-heading`}
  }

  .text {
    ${tw`mt-1 text-body text-chalk-muted`}
  }
`
