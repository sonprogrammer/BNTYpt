import { MouseEventHandler } from 'react'
import { format, isThisYear, isValid } from 'date-fns'
import { Expand, Images } from 'lucide-react'
import type { BodyCheckPhoto } from '../../hooks/useGetBodyCheckPhotos'
import { Button } from '../ui/Button'
import { StyledAlbumPhoto } from './style'

interface AlbumPhotoProps {
  photo: BodyCheckPhoto
  date: Date
  imageWidth: number
  selected: boolean
  onSelect: () => void
  onView: () => void
  onDelete: MouseEventHandler<HTMLButtonElement>
}

export const getOptimizedImageUrl = (url: string, width: number) => {
  if (!url || !url.includes('cloudinary.com')) return url || '/notfound.png';
  return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);
}

export function AlbumPhoto({ photo, date, imageWidth, selected, onSelect, onView, onDelete }: AlbumPhotoProps) {
  return (
    <StyledAlbumPhoto>
      <button
        type="button"
        aria-label={photo.text ? `${photo.text} 사진` : '앨범 사진'}
        aria-pressed={selected}
        title={photo.text || undefined}
        onClick={onSelect}
        className="select"
      />
      <div className="photo">
        <img
          src={getOptimizedImageUrl(photo.images[0], imageWidth)}
          alt=""
          onError={(e) => { e.currentTarget.src = '/notfound.png'; }}
          loading="lazy"
          decoding="async"
        />
        {photo.images.length > 1 && (
          <span className="count">
            <Images size={16} aria-hidden="true" />
            {photo.images.length}장
          </span>
        )}
        {selected && (
          <Button variant="danger" className="delete" onClick={onDelete}>
            삭제
          </Button>
        )}
        <button
          type="button"
          aria-label={`${photo.text ? `${photo.text} ` : ''}사진 크게 보기`}
          onClick={onView}
          className="view"
        >
          <Expand size={20} aria-hidden="true" />
        </button>
      </div>
      <figcaption>
        {photo.text && <span className="text">{photo.text}</span>}
        {isValid(date) && (
          <time dateTime={photo.uploadTime}>
            {format(date, isThisYear(date) ? 'M월 d일' : 'yyyy년 M월 d일')}
          </time>
        )}
      </figcaption>
    </StyledAlbumPhoto>
  )
}
