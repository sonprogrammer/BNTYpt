import { formatNoteDate } from '../../utils/formatNoteDate'
import { StyledPostCard } from './style'

interface Post {
  text: string;
  images: string[];
  uploadTime: string;
  title: string;
}

interface PostItemComponentProps {
  post: Post;
  handleClick: () => void;
}


const PostItemComponent = ({ post, handleClick }: PostItemComponentProps) => {
  const title = post.title || '제목 없음'
  const [thumbnail] = post.images ?? []

  return (
    <StyledPostCard type="button" aria-label={title} onClick={handleClick}>
      {thumbnail && (
        <span className="photo">
          <img src={thumbnail} alt="" loading="lazy" />
          {post.images.length > 1 && <span className="photo-count">사진 {post.images.length}장</span>}
        </span>
      )}
      <span className="content">
        <span className="date">{formatNoteDate(post.uploadTime)}</span>
        <span className="title">{title}</span>
        {post.text && <span className={thumbnail ? 'text' : 'text long'}>{post.text}</span>}
      </span>
    </StyledPostCard>
  )
}

export default PostItemComponent
