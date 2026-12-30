import { lazy, Suspense, useState } from 'react'
import { Camera } from 'lucide-react'
import { PostForm } from '../../components/PostForm'
import { Button } from '../../components/ui/Button'
import { PageHeading } from '../../components/ui/PageHeading'
import { AlbumSkeleton } from '../../components/BodyCheckComponent/AlbumSkeleton'
import { StyledAlbumContent } from './style'

const BodyCheckComponent = lazy(() => import('../../components/BodyCheckComponent/BodyCheckComponent'));



const BodyCheckPage = () => {
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false)


  const handleAddPhotoClick = () => {
    setShowUploadModal(true)
  }
  const handleCloseModal = () => {
    setShowUploadModal(false);
  };



  return (
    <>
      <PageHeading
        title="앨범"
        action={(
          <Button variant={showUploadModal ? 'secondary' : 'primary'} onClick={handleAddPhotoClick}>
            <Camera size={20} aria-hidden="true" />
            사진 추가
          </Button>
        )}
      />
      <StyledAlbumContent>
        <Suspense fallback={<AlbumSkeleton />}>
          <BodyCheckComponent onAddPhoto={handleAddPhotoClick} />
        </Suspense>
      </StyledAlbumContent>

      {showUploadModal && (
        <PostForm onSuccess={handleCloseModal} />
      )}
    </>
  )
}

export default BodyCheckPage
