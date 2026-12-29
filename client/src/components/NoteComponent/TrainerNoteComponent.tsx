import { Plus, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import useGetMembers from '../../hooks/useGetMemers'
import { useGetTrainerMemberNote } from '../../hooks/useGetTrainerMemberNote'
import { NotePostFormComponent } from '../NotePostFormComponent'
import { PostListComponent } from '../PostListComponent'
import { Button } from '../ui/Button'
import { PageHeading } from '../ui/PageHeading'
import { MemberPickerSkeleton } from './MemberPickerSkeleton'
import { NoteListSkeleton } from './NoteListSkeleton'
import { StyledMember, StyledMemberTabs, StyledNoteContainer } from './style'

export function TrainerNoteComponent() {
    const [modalOpen, setModalOpen] = useState(false)
    const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null)
    const {
        data: members = [],
        isLoading: isMembersLoading,
        isError: isMembersError,
        refetch: refetchMembers,
        isFetching: isMembersFetching,
    } = useGetMembers()
    const {
        data: memberNotes = [],
        isPending,
        isError,
        isFetching,
        refetch,
    } = useGetTrainerMemberNote(selectedMemberId)
    const selectedMember = members.find(member => member.memberId === selectedMemberId)

    const handleModalOpen = () => {
        setModalOpen(true)
    }
    const handleCloseModal = () => {
        setModalOpen(false)
        void refetch()
    }

    const hasEmptyNotes = Boolean(selectedMember) && !isPending && !isError && memberNotes.length === 0

    return (
        <>
            <PageHeading
                title="수업 노트"
                action={(
                    <Button
                        variant={hasEmptyNotes || modalOpen ? 'secondary' : 'primary'}
                        onClick={handleModalOpen}
                        disabled={!selectedMember || isMembersLoading || isMembersError}
                    >
                        <Plus size={20} aria-hidden="true" />
                        노트 쓰기
                    </Button>
                )}
            />
            <StyledNoteContainer>
                {isMembersLoading ? (
                    <MemberPickerSkeleton />
                ) : isMembersError ? (
                    <div className="py-8">
                        <p role="alert" className="text-body text-chalk-muted">회원 목록을 불러오지 못했어요.</p>
                        <Button
                            variant="secondary"
                            onClick={() => void refetchMembers()}
                            disabled={isMembersFetching}
                            className="mt-4"
                        >
                            <RotateCcw size={20} aria-hidden="true" />
                            {isMembersFetching ? '불러오는 중' : '다시 시도'}
                        </Button>
                    </div>
                ) : members.length === 0 ? (
                    <div className="py-8">
                        <p className="text-body text-chalk-muted">
                            아직 연결된 회원이 없어요. 홈의 QR을 회원이 스캔하면 여기에 나타나요.
                        </p>
                        <Link
                            to="/browse"
                            className="mt-2 inline-flex min-h-11 items-center rounded font-semibold text-chalk underline underline-offset-4 hover:text-chalk-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk"
                        >
                            홈으로 가기
                        </Link>
                    </div>
                ) : (
                    <>
                        <StyledMemberTabs role="group" aria-label="회원 고르기">
                            {members.map(member => (
                                <StyledMember
                                    key={member.memberId}
                                    type="button"
                                    aria-pressed={selectedMemberId === member.memberId}
                                    onClick={() => setSelectedMemberId(member.memberId)}
                                >
                                    {member.membersName}
                                </StyledMember>
                            ))}
                        </StyledMemberTabs>

                        <div>
                            {selectedMemberId === null ? (
                                <p className="text-body text-chalk-muted">회원을 고르면 수업 노트가 보여요.</p>
                            ) : isPending ? (
                                <NoteListSkeleton />
                            ) : isError ? (
                                <div>
                                    <p role="alert" className="text-body text-chalk-muted">수업 노트를 불러오지 못했어요.</p>
                                    <Button
                                        variant="secondary"
                                        onClick={() => void refetch()}
                                        disabled={isFetching}
                                        className="mt-4"
                                    >
                                        <RotateCcw size={20} aria-hidden="true" />
                                        {isFetching ? '불러오는 중' : '다시 시도'}
                                    </Button>
                                </div>
                            ) : memberNotes.length > 0 ? (
                                <PostListComponent eachMember={memberNotes} />
                            ) : (
                                <div>
                                    <p className="text-body text-chalk-muted">
                                        {selectedMember?.membersName ?? '선택한 회원'}님의 첫 수업 노트를 써 보세요.
                                    </p>
                                    <Button
                                        onClick={handleModalOpen}
                                        disabled={!selectedMember}
                                        variant={modalOpen ? 'secondary' : 'primary'}
                                        className="mt-4"
                                    >
                                        <Plus size={20} aria-hidden="true" />
                                        첫 노트 쓰기
                                    </Button>
                                </div>
                            )}
                        </div>
                    </>
                )}
                {modalOpen && selectedMember && (
                    <NotePostFormComponent selectedMember={selectedMember} closeModal={handleCloseModal} />
                )}
            </StyledNoteContainer>
        </>
    )
}
