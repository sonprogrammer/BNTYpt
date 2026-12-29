import { useGetEachMemberNote } from '../../hooks/useGetEachMemberNote'
import { PostListComponent } from '../PostListComponent'
import { PageHeading } from '../ui/PageHeading'
import { NoteListSkeleton } from './NoteListSkeleton'
import { StyledNoteContainer } from './style'

export function MemberNoteComponent() {
    const { data: notes, isPending, isError } = useGetEachMemberNote()

    return (
        <>
            <PageHeading title="수업 노트" />
            <StyledNoteContainer>
                {isPending ? (
                    <NoteListSkeleton />
                ) : isError ? (
                    <p role="alert" className="py-8 text-body text-chalk-muted">
                        수업 노트를 불러오지 못했어요. 잠시 후 다시 방문해 주세요.
                    </p>
                ) : notes.length > 0 ? (
                    <PostListComponent eachMember={notes} />
                ) : (
                    <p className="py-8 text-body text-chalk-muted">
                        아직 받은 수업 노트가 없어요. 트레이너가 노트를 쓰면 여기에 쌓여요.
                    </p>
                )}
            </StyledNoteContainer>
        </>
    )
}
