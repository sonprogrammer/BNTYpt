import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MemberNews } from './MemberNews'
import { StyledMemberHome, StyledPtCard, StyledPtCount } from './style'

interface MemberHomeProps {
  name: string | null
  count: number | undefined
  isPending: boolean
  scanner: ReactNode
}

export function MemberHome({ name, count, isPending, scanner }: MemberHomeProps) {
  return (
    <StyledMemberHome>
      <StyledPtCard>
        <h1>{name ? `${name}님, 남은 PT` : '남은 PT'}</h1>
        <StyledPtCount aria-label="남은 PT 횟수" aria-busy={isPending} $long={String(count ?? '').length > 2}>
          {isPending ? (
            <span aria-hidden="true" className="pending" />
          ) : count === undefined ? (
            <span className="failed">횟수를 불러오지 못했어요</span>
          ) : (
            <>
              <span className="number">{count}</span>
              <span className="unit">회</span>
            </>
          )}
        </StyledPtCount>
        {scanner}
        {!isPending && count === 0 && (
          <p className="empty">
            남은 횟수가 없어요. 트레이너에게 추가를 요청해 주세요.
            <Link to="/chat">채팅으로 가기</Link>
          </p>
        )}
      </StyledPtCard>
      <MemberNews />
    </StyledMemberHome>
  )
}
