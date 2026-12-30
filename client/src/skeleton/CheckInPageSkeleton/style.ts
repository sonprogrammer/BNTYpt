import styled from 'styled-components'
import tw from 'twin.macro'
import { StyledCheckIn } from '../../pages/CheckInPage/style'

export const StyledCheckInSkeleton = styled(StyledCheckIn)`
  .card {
    ${tw`h-[436px] animate-pulse motion-reduce:animate-none`}
  }
`
