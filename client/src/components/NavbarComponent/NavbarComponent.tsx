import { CalendarDays, ClipboardList, Images, MessageSquareText } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { StyledNavbar } from './style'

const items = [
  { path: '/bodycheck', label: '앨범', Icon: Images },
  { path: '/calendar', label: '기록', Icon: CalendarDays },
  { path: '/chat', label: '채팅', Icon: MessageSquareText },
  { path: '/note', label: '노트', Icon: ClipboardList },
]

const NavbarComponent = ({ hideOnMobile }: { hideOnMobile: boolean }) => (
  <StyledNavbar aria-label="주 메뉴" className={hideOnMobile ? 'hidden lg:flex' : 'grid lg:flex'}>
    {items.map(({ path, label, Icon }) => (
      <NavLink key={path} to={path}>
        <Icon size={22} aria-hidden="true" />
        {label}
      </NavLink>
    ))}
  </StyledNavbar>
)

export default NavbarComponent
