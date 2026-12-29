import { ChatMessagesSkeleton } from '../../components/ChatRoomComponent/ChatMessagesSkeleton'
import { MessageBox } from '../../components/ChatRoomComponent/MessageBox'
import { StyledContainer, StyledSendEl, Styledupper } from '../../components/ChatRoomComponent/style'
import { StyledContent } from './style'

const ChatRoomPageSkeleton = () => {
  return (
    <StyledContent>
      <StyledContainer>
        <Styledupper />
        <MessageBox>
          <ChatMessagesSkeleton />
        </MessageBox>
        <StyledSendEl>
          <div className="input-wrapper" />
        </StyledSendEl>
      </StyledContainer>
    </StyledContent>
  )
}

export default ChatRoomPageSkeleton
