
import { LogoComponent, NavbarComponent } from '../../components'
import { Outlet, useMatch } from 'react-router-dom'
import { StyledContainer, StyledOutlet } from './style'

function LayoutPage() {
  const isChatRoom = Boolean(useMatch('/chat/:chatRoomId'))

  return (
    <StyledContainer>
      <LogoComponent />
      <NavbarComponent hideOnMobile={isChatRoom} />
      <StyledOutlet>
        <Outlet />
      </StyledOutlet>
    </StyledContainer>
  )
}

export default LayoutPage
