import styled from 'styled-components'
import tw from 'twin.macro'
import { Link } from 'react-router-dom'

export const BrandHeader = styled.header`
  ${tw`grid items-center border-b border-line-strong bg-surface px-4 sm:px-8 lg:flex lg:px-7`}
  grid-area: brand;
  height: calc(64px + env(safe-area-inset-top));
  padding-top: env(safe-area-inset-top);
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
`

export const LogoLink = styled(Link)`
  ${tw`col-start-2 row-start-1 inline-flex min-h-11 items-center rounded text-[32px] leading-none text-logo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk`}
  font-family: 'rippedFont', sans-serif;
`

export const DesktopLogout = styled.div`
  ${tw`border-r border-t border-line bg-bar p-3`}
  grid-area: logout;
`
