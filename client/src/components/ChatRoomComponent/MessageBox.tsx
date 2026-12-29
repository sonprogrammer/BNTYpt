import type { ReactNode } from 'react'
import { StyledMessageBox, StyledMessages } from './style'

export function MessageBox({ children }: { children: ReactNode }) {
    return (
        <StyledMessageBox>
            <StyledMessages>{children}</StyledMessages>
        </StyledMessageBox>
    )
}
