import styled from 'styled-components'
import tw from 'twin.macro'
import { StyledMemberHome, StyledTrainerHome } from '../../pages/MainPage/style'

export const StyledTrainerHomeSkeleton = styled(StyledTrainerHome)`
  ${tw`animate-pulse motion-reduce:animate-none`}

  .name {
    ${tw`mx-auto h-8 w-48 rounded-lg bg-raised lg:mx-0 lg:h-11 lg:w-64`}
  }

  .text {
    ${tw`mx-auto mt-2 h-12 w-64 rounded-lg bg-raised sm:h-14 sm:w-80 lg:mx-0`}
  }

  .qr {
    ${tw`h-[232px] w-[232px] rounded-2xl bg-raised sm:h-[300px] sm:w-[300px] lg:h-[320px] lg:w-[320px]`}
  }

  .action {
    ${tw`h-14 rounded-xl bg-raised`}
  }
`

export const StyledMemberHomeSkeleton = styled(StyledMemberHome)`
  ${tw`animate-pulse motion-reduce:animate-none`}

  .pt {
    ${tw`h-[330px] rounded-3xl bg-surface sm:h-[347px] lg:h-[355px]`}
  }

  .news {
    ${tw`h-[234px] rounded-3xl bg-surface sm:h-[280px]`}
  }
`
