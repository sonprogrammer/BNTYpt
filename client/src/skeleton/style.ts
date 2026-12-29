import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledActionSkeleton = styled.div`
  ${tw`h-12 w-32 animate-pulse rounded-xl bg-raised motion-reduce:animate-none`}
`
