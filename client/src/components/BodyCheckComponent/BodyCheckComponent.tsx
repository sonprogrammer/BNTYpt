import { useState } from 'react'
import { parseISO } from 'date-fns'
import { Camera } from 'lucide-react'
import toast from 'react-hot-toast'
import useDeletePhoto from '../../hooks/useDeletePhoto'
import { useGetBodyCheckPhotos, type BodyCheckPhoto } from '../../hooks/useGetBodyCheckPhotos'
import DeleteModal from '../DeleteModalComponent/DeleteModalComponent'
import { Button } from '../ui/Button'
import { AlbumPhoto } from './AlbumPhoto'
import { AlbumSkeleton } from './AlbumSkeleton'
import { PhotoViewerSheet } from './PhotoViewerSheet'
import { StyledAlbumGrid } from './style'


function BodyCheckComponent({ onAddPhoto }: { onAddPhoto: () => void }) {
  const [clickedForDelete, setClickedForDelete] = useState<string | null>(null)
  const [viewingPhoto, setViewingPhoto] = useState<BodyCheckPhoto | null>(null)
  const [deletingPhoto, setDeletingPhoto] = useState<BodyCheckPhoto | null>(null)

  const deleteMutation = useDeletePhoto()

  
  const { data: photos=[], isPending, isLoadingError } = useGetBodyCheckPhotos()

  const handleDelete = (photoId: string) => {
    deleteMutation.mutate(photoId, {
      onSuccess: () => {
        toast.success('사진을 삭제했어요.')
        setClickedForDelete(null)
        setDeletingPhoto(null)
      },
      onError: () => toast.error('사진을 삭제하지 못했어요.')
    })
  }

  if (isPending) return <AlbumSkeleton />

  if (isLoadingError) {
    return (
      <p role="alert" className="py-8 text-body text-chalk-muted">
        사진을 불러오지 못했어요. 잠시 후 다시 방문해 주세요.
      </p>
    )
  }

  if (photos.length === 0) {
    return (
      <div className="py-8">
        <p className="text-body text-chalk-muted">첫 사진을 남겨 두면 변화를 비교할 수 있어요.</p>
        <Button variant="secondary" className="mt-4" onClick={onAddPhoto}>
          <Camera size={20} aria-hidden="true" />
          사진 추가
        </Button>
      </div>
    )
  }

  return (
    <>
      <StyledAlbumGrid>
        {photos.map((photo, index) => (
          <AlbumPhoto
            key={photo.imageId}
            photo={photo}
            date={parseISO(photo.uploadTime)}
            imageWidth={index === 0 ? 800 : 400}
            selected={clickedForDelete === photo.imageId}
            onSelect={() => setClickedForDelete(clickedForDelete === photo.imageId ? null : photo.imageId)}
            onView={() => setViewingPhoto(photo)}
            onDelete={() => setDeletingPhoto(photo)}
          />
        ))}
      </StyledAlbumGrid>
      <PhotoViewerSheet photo={viewingPhoto} onClose={() => setViewingPhoto(null)} />
      {deletingPhoto && (
        <DeleteModal
          title={deletingPhoto.images.length > 1 ? `사진 ${deletingPhoto.images.length}장을 삭제할까요?` : '사진을 삭제할까요?'}
          description="삭제한 사진은 되돌릴 수 없어요."
          isDeleting={deleteMutation.isPending}
          onConfirm={() => handleDelete(deletingPhoto.imageId)}
          onCancel={() => setDeletingPhoto(null)}
        />
      )}
    </>
  )
}

export default BodyCheckComponent
