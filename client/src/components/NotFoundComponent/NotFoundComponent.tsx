import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/Button'
import { StyledBrandLogo } from '../ui/style'
import { StyledContainer, StyledText, StyledSubText } from './style'

const NotFoundComponent = () => {
  const navigate = useNavigate()

  const handleGoBack = () => {
    navigate(-1)
  }
  
  return (
    <StyledContainer>
      <StyledBrandLogo>BNTY</StyledBrandLogo>
      <StyledText>페이지를 찾을 수 없어요</StyledText>
      <StyledSubText>주소가 바뀌었거나 없는 페이지예요.</StyledSubText>
      <Button onClick={handleGoBack}>이전 화면으로</Button>
    </StyledContainer>
  )
}

export default NotFoundComponent;
