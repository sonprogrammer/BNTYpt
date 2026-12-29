
import { ChattingBoxComponent } from '../../components'
import { PageHeading } from '../../components/ui/PageHeading'
import { StyledChatContent } from './style'

const ChatPage = () => {
  return (
    <>
      <PageHeading title="채팅" />
      <StyledChatContent>
        <ChattingBoxComponent />
      </StyledChatContent>
    </>
  )
}

export default ChatPage
