import styled from 'styled-components'
import tw from 'twin.macro'

export const FileInputWrapper = styled.div`
  ${tw`relative`}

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

export const PreviewContainer = styled.div`
  ${tw`flex gap-2 overflow-x-auto py-1`}

  img {
    ${tw`h-28 w-28 shrink-0 rounded-xl object-cover`}
  }
`
