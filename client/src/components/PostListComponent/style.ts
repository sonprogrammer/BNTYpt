import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledPostGrid = styled.ul`
  ${tw`grid gap-3.5 sm:gap-5`}
  grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
`

export const StyledPostDetail = styled.div`
  ${tw`flex min-w-0 flex-col gap-4`}

  .date {
    ${tw`text-body text-chalk-muted`}
  }

  .text {
    ${tw`whitespace-pre-wrap text-note`}
  }

  img {
    ${tw`block h-auto w-full shrink-0 rounded-2xl`}
  }

  textarea {
    min-height: 200px;
  }
`

export const StyledPostActions = styled.div`
  ${tw`grid grid-cols-2 gap-2.5`}
`
