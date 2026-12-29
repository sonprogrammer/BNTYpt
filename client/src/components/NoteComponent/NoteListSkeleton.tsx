import { StyledNoteSkeletonGrid } from './style'

export function NoteListSkeleton() {
    return (
        <div role="status" aria-label="수업 노트를 불러오는 중">
            <StyledNoteSkeletonGrid aria-hidden="true">
                {[1, 2, 3].map(card => (
                    <li key={card}>
                        <div className="photo" />
                        <div className="content">
                            <div className="date" />
                            <div className="title" />
                            <div className="text" />
                        </div>
                    </li>
                ))}
            </StyledNoteSkeletonGrid>
        </div>
    )
}
