import { ChatListSkeleton } from '../../components/ChattingBoxComponent/ChatListSkeleton'
import { PageHeading } from '../../components/ui/PageHeading'
import { StyledContent } from './style'

const ChatPageSkeleton = () => {
  return (
    <>
      <PageHeading title="채팅" />
      <StyledContent>
        <ChatListSkeleton />
      </StyledContent>
    </>
  )
}

export default ChatPageSkeleton
