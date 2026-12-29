import styled from 'styled-components'
import tw from 'twin.macro'
import { StyledPostGrid } from '../PostListComponent/style'

export const StyledNoteContainer = styled.div`
    ${tw`w-full px-4 pb-8 pt-2 sm:px-8 sm:pb-10`}
`

export const StyledMemberTabs = styled.div`
    ${tw`-mx-4 mb-4 flex gap-x-6 overflow-x-auto border-b border-line px-4 sm:-mx-8 sm:mb-5 sm:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0`}
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
`

export const StyledMember = styled.button`
    ${tw`
        min-h-12 min-w-11 shrink-0 text-[17px] font-semibold text-chalk-muted
        transition-colors duration-[160ms] ease-out hover:text-chalk motion-reduce:transition-none
        focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk
    `}
    outline-offset: -2px;

    &[aria-pressed='true'] {
        ${tw`font-extrabold text-chalk`}
        box-shadow: inset 0 -3px 0 var(--logo);
    }
`

export const StyledMemberSkeleton = styled(StyledMemberTabs)`
    ${tw`animate-pulse overflow-hidden motion-reduce:animate-none`}

    .member { ${tw`my-3 h-6 w-14 shrink-0 rounded bg-raised`} }
`

export const StyledNoteSkeletonGrid = styled(StyledPostGrid)`
    ${tw`animate-pulse motion-reduce:animate-none`}

    li { ${tw`overflow-hidden rounded-3xl bg-surface`} }
    .photo { ${tw`bg-raised`} aspect-ratio: 16 / 9; }
    .content { ${tw`flex flex-col gap-2.5 px-5 pb-6 pt-5`} }
    .date { ${tw`h-4 w-28 rounded bg-raised`} }
    .title { ${tw`h-6 w-3/4 rounded bg-raised`} }
    .text { ${tw`h-11 rounded bg-raised`} }
`
