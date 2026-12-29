import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledSubmitEl = styled.div`
  ${tw`relative flex flex-col gap-4`}

  input {
    ${tw`sr-only`}
  }

  label {
    ${tw`flex min-h-[52px] cursor-pointer items-center gap-2 rounded-xl border border-control px-4 text-body text-chalk hover:bg-raised`}
  }

  input:focus-visible + label {
    outline: 2px solid var(--text);
    outline-offset: 2px;
  }
`

export const ImagePreviewWrapper = styled.div`
  ${tw`flex gap-2 overflow-x-auto py-1`}

  img {
    ${tw`h-20 w-20 shrink-0 rounded-xl object-cover`}
  }
`
