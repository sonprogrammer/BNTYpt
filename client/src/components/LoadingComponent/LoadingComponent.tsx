import { StyledBrandLogo } from '../ui/style'
import { StyledContainer } from './style'

interface LoadingComponentProps {
    message: string
}

export function LoadingComponent({ message }: LoadingComponentProps) {
    return (
        <StyledContainer role="status">
            <StyledBrandLogo>BNTY</StyledBrandLogo>
            <p>{message}</p>
        </StyledContainer>
    )
}
