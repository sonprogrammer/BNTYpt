
import { BrandHeader, DesktopLogout, LogoLink } from './style'
import { useNavigate } from 'react-router-dom'
import { useResetRecoilState } from 'recoil'
import toast from 'react-hot-toast'

import { usePostLogout } from '../../hooks/usePostLogout';
import { useState } from 'react';
import LogoutModal from '../LogoutModalComponent/LogoutModalComponent';
import { LogOut } from 'lucide-react';
import { accessTokenState, userState } from '../../state/userState';
import { Button } from '../ui/Button';



const LogoComponent = () => {
  const resetUser = useResetRecoilState(userState)
  const resetAccessToken = useResetRecoilState(accessTokenState)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

  const logoutMutation =usePostLogout()

  const navigate = useNavigate()

  const handleLogoutClick = () => {
    setIsModalOpen(true)
  }


  const handleLogoutConfirm = async () => {
    try {
      await logoutMutation.mutateAsync();
      resetUser();
      resetAccessToken()
      navigate('/');
    } catch (e) {
      console.error("logout error", e);
      toast.error('로그아웃하지 못했어요. 다시 시도해 주세요.')
    }
  }


  return (
    <>
      <BrandHeader>
        <LogoLink to="/browse" aria-label="BNTY 홈">BNTY</LogoLink>
        <Button variant="quiet" className="col-start-3 row-start-1 justify-self-end !px-3 lg:hidden" onClick={handleLogoutClick}>
          로그아웃
        </Button>
      </BrandHeader>

      <DesktopLogout className="hidden lg:block">
        <Button variant="quiet" className="w-full !justify-start" onClick={handleLogoutClick}>
          <LogOut size={20} aria-hidden="true" />
          로그아웃
        </Button>
      </DesktopLogout>

      <LogoutModal
        open={isModalOpen}
        onConfirm={handleLogoutConfirm}
        onCancel={() => setIsModalOpen(false)}
      />
    </>
  )
}

export default LogoComponent
