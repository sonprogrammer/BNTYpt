
import { LogoComponent } from '../../components/LogoComponent'
import { NavbarComponent } from '../../components/NavbarComponent'
import { Navigate, Outlet, useMatch } from 'react-router-dom'
import { useRecoilValue } from 'recoil'
import { isAuthLoadingState, userState } from '../../state/userState'
import { StyledContainer, StyledOutlet } from './style'

function LayoutPage() {
  const isChatRoom = Boolean(useMatch('/chat/:chatRoomId'))
  const isAuthLoading = useRecoilValue(isAuthLoadingState)
  const user = useRecoilValue(userState)

  if (!isAuthLoading && !user.objectId) return <Navigate to="/" replace />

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
