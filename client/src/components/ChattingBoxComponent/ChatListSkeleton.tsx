import { StyledListSkeleton } from './style'

export function ChatListSkeleton() {
    return (
        <StyledListSkeleton role="status" aria-label="대화 목록을 불러오는 중">
            {[1, 2, 3, 4, 5].map(row => (
                <div key={row} className="row">
                    <div className="profile" />
                    <div className="lines">
                        <div className="name" />
                        <div className="message" />
                    </div>
                </div>
            ))}
        </StyledListSkeleton>
    )
}
