import { ChatMessagesSkeleton } from '../../components/ChatRoomComponent/ChatMessagesSkeleton'
import { StyledContainer, StyledMessageBox, StyledSendEl, Styledupper } from '../../components/ChatRoomComponent/style'
import { StyledContent } from './style'

const ChatRoomPageSkeleton = () => {
  return (
    <StyledContent>
      <StyledContainer>
        <Styledupper />
        <StyledMessageBox>
          <ChatMessagesSkeleton />
        </StyledMessageBox>
        <StyledSendEl>
          <div className="input-wrapper" />
        </StyledSendEl>
      </StyledContainer>
    </StyledContent>
  )
}

export default ChatRoomPageSkeleton
