import styled from 'styled-components'
import tw from 'twin.macro'

export const StyledAlbumGrid = styled.div`
  ${tw`grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6`}

  > :first-child {
    ${tw`col-span-2 sm:row-span-2`}
  }
`

export const StyledAlbumPhoto = styled.figure`
  ${tw`relative isolate flex min-w-0 flex-col`}

  .select {
    ${tw`absolute inset-0 z-10 w-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk`}
  }

  .photo {
    ${tw`relative overflow-hidden rounded-2xl bg-surface`}
    aspect-ratio: 4 / 5;
  }

  .photo img {
    ${tw`absolute inset-0 h-full w-full object-cover`}
  }

  .count {
    ${tw`absolute left-2 top-2 flex h-8 items-center gap-1.5 rounded-xl px-2.5 text-small font-semibold text-chalk`}
    background: rgb(23 24 28 / 0.8);
  }

  .view {
    ${tw`absolute right-2 top-2 z-20 flex h-11 w-11 items-center justify-center rounded-xl text-chalk transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk motion-reduce:transition-none`}
    background: rgb(23 24 28 / 0.8);
  }

  .view:hover {
    ${tw`bg-bg`}
  }

  .delete {
    ${tw`absolute bottom-2 right-2 z-20 bg-bg`}
  }

  figcaption {
    ${tw`flex min-w-0 flex-col px-0.5 pt-2`}
  }

  .text {
    ${tw`truncate text-body font-semibold`}
  }

  time {
    ${tw`text-small text-chalk-muted`}
  }

  &:first-child {
    .photo {
      ${tw`rounded-3xl sm:flex-auto`}
    }

    .text {
      ${tw`text-lg font-bold`}
    }
  }

  @media (max-width: 639px) {
    &:first-child .photo {
      aspect-ratio: 1;
    }
  }
`

export const StyledPhotoSkeleton = styled.div`
  ${tw`flex animate-pulse flex-col motion-reduce:animate-none`}

  .photo {
    ${tw`rounded-2xl bg-raised`}
    aspect-ratio: 4 / 5;
  }

  .text {
    ${tw`mt-3 h-10 w-2/3 rounded bg-surface`}
  }

  &:first-child .photo {
    ${tw`rounded-3xl sm:flex-auto`}
  }

  @media (max-width: 639px) {
    &:first-child .photo {
      aspect-ratio: 1;
    }
  }
`

export const StyledModalActions = styled.div`
  ${tw`grid grid-cols-2 gap-2`}
`

export const StyledPhotoViewer = styled.div`
  ${tw`flex flex-col items-center gap-3`}

  img {
    ${tw`max-w-full rounded-2xl object-contain`}
    max-height: 70dvh;
  }

  p {
    ${tw`w-full text-body font-semibold`}
  }

  time {
    ${tw`w-full text-small text-chalk-muted`}
  }
`
