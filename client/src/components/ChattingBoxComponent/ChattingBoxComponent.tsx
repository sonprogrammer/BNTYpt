import { useMemo } from 'react'
import { StyledContainer, StyledContent, StyledProfile, StyledNotMember, LastMsgWrapper, UnreadBadge } from './style'
import { useNavigate } from 'react-router-dom'
import { MessageSquareText } from 'lucide-react'
import { format, isToday, isValid, parseISO } from 'date-fns'
import { useRecoilValue } from 'recoil'
import { useChatRooms } from '../../hooks/useChatRooms'
import { userState } from '../../state/userState'
import { ChatListSkeleton } from './ChatListSkeleton'


const ChattingBoxComponent = () => {
    const navigate = useNavigate()
    const user = useRecoilValue(userState)

    const { chatRooms, isLoading } = useChatRooms()


    const orderedChatRooms = useMemo(() => {
        return[...chatRooms].sort((a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )},[chatRooms])




    if (isLoading) return <ChatListSkeleton />
    return (
        <>
            {orderedChatRooms.length === 0 ? (
                <StyledNotMember>
                    <MessageSquareText size={32} className="mb-3 text-chalk-muted" aria-hidden="true" />
                    <p>{user.role === 'trainer' ? '홈의 QR을 회원이 스캔하면 대화가 열려요.' : '트레이너의 QR을 스캔하면 대화가 열려요.'}</p>
                </StyledNotMember>
            ) : (
                orderedChatRooms.map((room) => (
                    <StyledContainer type="button" key={room._id} onClick={() => navigate(`/chat/${room.opponentName}`)}>
                        <StyledProfile aria-hidden="true">
                            {Array.from(room.opponentName?.trim() || '?')[0]}
                        </StyledProfile>
                        <StyledContent>
                            <div className="top-row">
                                <h2 className={room.unRead ? 'unread' : ''}>{room.opponentName || '이름 없음'}</h2>
                                {room.updatedAt && (() => {
                                    const updatedAt = parseISO(room.updatedAt)
                                    return isValid(updatedAt) && <time dateTime={room.updatedAt}>{isToday(updatedAt) ? format(updatedAt, 'HH:mm') : format(updatedAt, 'M월 d일')}</time>
                                })()}
                            </div>
                            <LastMsgWrapper>
                                <p className={`msg-text ${room.unRead ? 'unread' : ''}`}>{room.lastMessage || '새로운 대화가 없습니다.'}</p>
                                {room.unRead && <UnreadBadge><span aria-hidden="true" />새 메시지</UnreadBadge>}
                            </LastMsgWrapper>
                        </StyledContent>
                    </StyledContainer>
                ))
            )}
        </>
    )
}

export default ChattingBoxComponent
