import { useMemo, useState } from 'react'
import DeleteModal from '../DeleteModalComponent/DeleteModalComponent';
import { PostItemComponent } from '../PostItemComponent';
import useDeleteNote from '../../hooks/useDeleteNote';
import { useRecoilValue } from 'recoil';
import usePutNote from '../../hooks/usePutNote';
import toast from 'react-hot-toast'
import { userRoleSelector } from '../../state/userState';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { Sheet } from '../ui/Sheet';
import { formatNoteDate } from '../../utils/formatNoteDate';
import { StyledPostActions, StyledPostDetail, StyledPostGrid } from './style';

interface Post {
  _id: string;       
  title: string;     
  text: string;      
  images: string[];  
  uploadTime: string;
  memberId: string;  
  __v: number;       
  imageUrl?: string; 
}
interface PostListProps {
  eachMember: Post[]
}

const getOptimizedImageUrl = (url: string) => {
  if (!url || !url.includes('cloudinary.com')) return url;
  return url.replace('/upload/', '/upload/f_auto,q_auto,w_600/');
};

const PostListComponent = ({ eachMember }: PostListProps) => {
  const [modalOpen, setModalOpen] = useState<boolean>(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [editMode, setEditMode] = useState<boolean>(false)
  const [editTitle, setEditTitle] = useState<string>('')
  const [editText, setEditText] = useState<string>('')

  const currentUserRole = useRecoilValue(userRoleSelector)

  const memberId = selectedPost?.memberId || ''

  const deletMutation = useDeleteNote(memberId)
  const editMutation = usePutNote(memberId)


  const orderedPosts = useMemo(
    () => [...(eachMember ?? [])].sort((a, b) => new Date(b.uploadTime).getTime() - new Date(a.uploadTime).getTime()),
    [eachMember]
  )

  const handleClick = (post: Post) => {
    setModalOpen(true)
    setSelectedPost(post)
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setSelectedPost(null)
    setEditMode(false)
  }


  const handleDelete = async(noteId: string) => {
      deletMutation.mutate(noteId, {
        onSuccess: () => {
          toast.success('수업 노트를 삭제했어요.')
          setDeleteModalOpen(false)
          setModalOpen(false)
        }
      })

  }

  const handleEdit = () => {
    if (!selectedPost) return
    setEditMode(true)
    setEditTitle(selectedPost.title)
    setEditText(selectedPost.text)
  }

  const handleSave = (noteId: string) => {
    editMutation.mutate({ noteId, title: editTitle, text: editText },
      {
        onSuccess: (res) => {
          setSelectedPost(res.note)
          setEditMode(false)
          toast.success('수업 노트를 수정했어요.')
        },
      }
    )
  }
  const selectedTitle = selectedPost?.title || '제목 없음'

  return (
    <>
      <StyledPostGrid>
        {orderedPosts.map((post, i) => (
          <li key={post._id || i}>
            <PostItemComponent post={post} handleClick={() => handleClick(post)} />
          </li>
        ))}
      </StyledPostGrid>

      {modalOpen && selectedPost && (
        <Sheet
          open
          title={editMode ? '수업 노트 수정' : selectedTitle}
          onClose={handleCloseModal}
          actions={editMode ? (
            <StyledPostActions>
              <Button variant="quiet" onClick={() => setEditMode(false)}>취소</Button>
              <Button onClick={() => handleSave(selectedPost._id)}>저장하기</Button>
            </StyledPostActions>
          ) : currentUserRole === 'trainer' && (
            <StyledPostActions>
              <Button variant="danger" onClick={() => setDeleteModalOpen(true)}>삭제하기</Button>
              <Button variant="secondary" onClick={handleEdit}>수정하기</Button>
            </StyledPostActions>
          )}
        >
          <StyledPostDetail>
            <time dateTime={selectedPost.uploadTime} className="date">{formatNoteDate(selectedPost.uploadTime)}</time>
            {!editMode && selectedPost.text && <p className="text">{selectedPost.text}</p>}
            {editMode && (
              <>
                <Field label="제목">
                  <input autoFocus type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                </Field>
                <Field label="내용">
                  <textarea value={editText} onChange={(e) => setEditText(e.target.value)} />
                </Field>
              </>
            )}
            {selectedPost.images?.map((source, i) => (
              <img key={i} src={getOptimizedImageUrl(source)} alt={`수업 노트 사진 ${i + 1}`} />
            ))}
          </StyledPostDetail>
        </Sheet>
      )}

      {deleteModalOpen && selectedPost && (
        <DeleteModal
          title="수업 노트를 삭제할까요?"
          description="회원에게도 보이지 않게 되고, 되돌릴 수 없어요."
          isDeleting={deletMutation.isPending}
          onConfirm={() => handleDelete(selectedPost._id)}
          onCancel={() => setDeleteModalOpen(false)}
        />
      )}
    </>
  )
}
export default PostListComponent
