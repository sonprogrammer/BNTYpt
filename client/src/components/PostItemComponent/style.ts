import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledPostCard = styled.button`
  ${tw`flex h-full w-full flex-col overflow-hidden rounded-3xl bg-surface text-left transition-colors duration-[160ms] ease-out hover:bg-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk motion-reduce:transition-none`}

  .photo {
    ${tw`relative block w-full shrink-0 bg-raised`}
    aspect-ratio: 16 / 9;
  }

  .photo img {
    ${tw`absolute inset-0 h-full w-full object-cover`}
  }

  .photo-count {
    ${tw`absolute bottom-2.5 right-2.5 rounded-lg bg-bg px-2 py-0.5 text-small text-chalk`}
  }

  .content {
    ${tw`flex w-full min-w-0 flex-col px-5 pb-5 pt-4`}
  }

  .date {
    ${tw`text-small text-chalk-muted`}
  }

  .title {
    ${tw`mt-0.5 text-heading line-clamp-2`}
  }

  .text {
    ${tw`mt-1.5 whitespace-pre-line text-body text-chalk-muted line-clamp-2`}
  }

  .text.long {
    -webkit-line-clamp: 4;
  }

  @media (min-width: 640px) {
    .text.long {
      -webkit-line-clamp: 9;
    }
  }
`
