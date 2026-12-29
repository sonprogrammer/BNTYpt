import { format, isValid, parseISO } from 'date-fns'
import { ko } from 'date-fns/locale'
import type { BodyCheckPhoto } from '../../hooks/useGetBodyCheckPhotos'
import { Sheet } from '../ui/Sheet'
import { StyledPhotoViewer } from './style'

interface PhotoViewerSheetProps {
  photo: BodyCheckPhoto | null
  onClose: () => void
}

export function PhotoViewerSheet({ photo, onClose }: PhotoViewerSheetProps) {
  const date = photo ? parseISO(photo.uploadTime) : null
  const title = '사진 크게 보기'

  return (
    <Sheet open={photo !== null} title={title} onClose={onClose}>
      {photo && (
        <StyledPhotoViewer>
          <img
            src={photo.imageUrl || '/notfound.png'}
            alt={photo.text || title}
            onError={event => { event.currentTarget.src = '/notfound.png' }}
          />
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
