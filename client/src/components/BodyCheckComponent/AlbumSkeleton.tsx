import { StyledAlbumGrid, StyledPhotoSkeleton } from './style'

export const AlbumSkeleton = () => (
  <div role="status" aria-label="사진을 불러오는 중">
    <StyledAlbumGrid aria-hidden="true">
      {[1, 2, 3, 4, 5].map(photo => (
        <StyledPhotoSkeleton key={photo}>
          <div className="photo" />
          <div className="text" />
        </StyledPhotoSkeleton>
      ))}
    </StyledAlbumGrid>
  </div>
)
