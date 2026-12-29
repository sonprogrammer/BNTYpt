import { AlbumSkeleton } from '../../components/BodyCheckComponent/AlbumSkeleton'
import { PageHeading } from '../../components/ui/PageHeading'
import { StyledActionSkeleton } from '../style'
import { StyledContent } from './style'

const BodyCheckPageSkeleton = () => {
  return (
    <>
      <PageHeading title="앨범" action={<StyledActionSkeleton />} />
      <StyledContent>
        <AlbumSkeleton />
      </StyledContent>
    </>
  )
}

export default BodyCheckPageSkeleton
