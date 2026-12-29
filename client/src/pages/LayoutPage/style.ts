import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledContainer = styled.div`
  ${tw`grid w-full bg-bg text-chalk`}
  height: 100dvh;
  grid-template: 'brand' auto 'content' minmax(0, 1fr) 'nav' auto / minmax(0, 1fr);

  @media (min-width: 1024px) {
    grid-template:
      'brand brand' auto
      'nav content' minmax(0, 1fr)
      'logout content' auto / 208px minmax(0, 1fr);
  }
`

export const StyledOutlet = styled.main`
  ${tw`min-w-0 overflow-auto`}
  grid-area: content;
`
