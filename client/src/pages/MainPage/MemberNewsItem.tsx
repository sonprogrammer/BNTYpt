import { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

interface MemberNewsItemProps {
  to: string
  Icon: LucideIcon
  label: string
  title: string
  side?: string
  isUnread?: boolean
  isPending: boolean
}

export function MemberNewsItem({ to, Icon, label, title, side, isUnread = false, isPending }: MemberNewsItemProps) {
  return (
    <li>
      <Link to={to} aria-busy={isPending}>
        <span className="icon">
          <Icon size={22} aria-hidden="true" />
        </span>
        <span className="content">
          <span className="label">{label}</span>
          {isPending ? <span aria-hidden="true" className="pending" /> : <span className="title">{title}</span>}
        </span>
        {!isPending && side && <span className={isUnread ? 'side unread' : 'side'}>{side}</span>}
      </Link>
    </li>
  )
}
