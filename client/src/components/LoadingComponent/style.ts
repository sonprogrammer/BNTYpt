import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledContainer = styled.div`
  ${tw`flex flex-col items-center justify-center gap-4 bg-bg px-4 text-center`}
  min-height: 100dvh;

  p {
    ${tw`text-body text-chalk-muted`}
  }
`
