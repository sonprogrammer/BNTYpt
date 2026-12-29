import { StyledMemberSkeleton } from './style'

export function MemberPickerSkeleton() {
    return (
        <StyledMemberSkeleton role="status" aria-label="회원 목록을 불러오는 중">
            {[1, 2, 3, 4].map(member => (
                <div key={member} className="member" />
            ))}
        </StyledMemberSkeleton>
    )
}
