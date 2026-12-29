import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledNavbar = styled.nav`
  ${tw`grid-cols-4 border-t border-line-strong bg-bar lg:flex-col lg:gap-1 lg:overflow-y-auto lg:border-r lg:border-t-0 lg:border-line lg:px-3 lg:py-4`}
  grid-area: nav;
  padding-bottom: env(safe-area-inset-bottom);

  a {
    ${tw`flex min-h-[68px] flex-col items-center justify-center gap-1 px-1 text-small font-semibold text-chalk-muted transition-colors duration-[160ms] ease-out motion-reduce:transition-none lg:min-h-12 lg:flex-row lg:justify-start lg:gap-3 lg:rounded-xl lg:px-4 lg:text-base`}
  }

  a:hover {
    ${tw`text-chalk`}
  }

  a[aria-current='page'] {
    ${tw`text-chalk lg:bg-raised`}
  }

  a:focus-visible {
    outline: 2px solid var(--text);
    outline-offset: -4px;
  }
`
