import { StyledMessagesSkeleton } from './style'

export function ChatMessagesSkeleton() {
    return (
        <StyledMessagesSkeleton role="status" aria-label="메시지를 불러오는 중">
            <div className="long" />
            <div className="mine" />
            <div />
            <div className="mine long" />
            <div />
        </StyledMessagesSkeleton>
    )
}
