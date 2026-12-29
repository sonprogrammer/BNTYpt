import { useRecoilValue } from 'recoil'
import { MemberPickerSkeleton } from '../../components/NoteComponent/MemberPickerSkeleton'
import { NoteListSkeleton } from '../../components/NoteComponent/NoteListSkeleton'
import { StyledNoteContainer } from '../../components/NoteComponent/style'
import { PageHeading } from '../../components/ui/PageHeading'
import { userRoleSelector } from '../../state/userState'
import { StyledActionSkeleton } from '../style'

const NotePageSkeleton = () => {
  const role = useRecoilValue(userRoleSelector)
  const isTrainer = role === 'trainer'

  return (
    <>
      <PageHeading title="수업 노트" action={isTrainer && <StyledActionSkeleton />} />
      <StyledNoteContainer>
        {isTrainer ? <MemberPickerSkeleton /> : role && <NoteListSkeleton />}
      </StyledNoteContainer>
    </>
  )
}

export default NotePageSkeleton
