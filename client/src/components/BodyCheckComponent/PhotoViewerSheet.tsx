import { format, isValid, parseISO } from 'date-fns'
import { ko } from 'date-fns/locale'
import type { BodyCheckPhoto } from '../../hooks/useGetBodyCheckPhotos'
import { Sheet } from '../ui/Sheet'
import { getOptimizedImageUrl } from './AlbumPhoto'
import { StyledPhotoViewer } from './style'

interface PhotoViewerSheetProps {
  photo: BodyCheckPhoto | null
  onClose: () => void
}

export function PhotoViewerSheet({ photo, onClose }: PhotoViewerSheetProps) {
  const date = photo ? parseISO(photo.uploadTime) : null
  const title = '사진 크게 보기'
  const images = photo?.images.length ? photo.images : ['']

  return (
    <Sheet open={photo !== null} title={title} onClose={onClose}>
      {photo && (
        <StyledPhotoViewer>
          {images.map((image, index) => (
            <img
              key={index}
              src={getOptimizedImageUrl(image, 1200)}
              alt={images.length > 1 ? `${photo.text || '앨범 사진'} ${index + 1}` : photo.text || title}
              onError={event => { event.currentTarget.src = '/notfound.png' }}
            />
          ))}
          {photo.text && <p>{photo.text}</p>}
          {date && isValid(date) && (
            <time dateTime={photo.uploadTime}>
              {format(date, 'yyyy년 M월 d일 EEEE', { locale: ko })}
            </time>
          )}
        </StyledPhotoViewer>
      )}
    </Sheet>
  )
}
