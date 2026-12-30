import React, { useState } from 'react'
import { StyledActions, StyledBorderLight, StyledBox, StyledCard, StyledContainer, StyledHeading, StyledKakaoLoginBtn, StyledSignUpGuide } from './style'
import { RolePicker } from './RolePicker'
import SignupComponent from './SignupComponent';
import toast from 'react-hot-toast'
import { Button } from '../ui/Button'
import { Field } from '../ui/Field'
import { useKakaoLogin } from '../../hooks/useKakaoLogin';
import { useRegularLogin } from '../../hooks/useRegularLogin';




const LandingComponent = () => {
    const [selectedRole, setSelectedRole] = useState<'trainer' | 'member' | null>(null)
    const [signup, setSignup] = useState<boolean>(false)
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');


    const { mutate: regularLogin} = useRegularLogin()
    const {handleKakaoLogin } = useKakaoLogin()



    const handleRadioChage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const role = e.target.value
        if(role==='trainer' || role ==='member'){
            setSelectedRole(role)
            sessionStorage.setItem('login-role', role) //로그인 완료되면 삭제 처리하기 카카오 콜백 땜에 그럼
        }
    }


    const hanldeSignup = () => {
        setSignup(true)
    }

    const handleKakao = () => {
        if(!selectedRole){
            toast.error('역할을 선택하세요')
            return
        }
        handleKakaoLogin()

    }

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        if (!email || !password) {
            toast.error('이메일과 비밀번호를 입력하세요.');
            return;
        }
        if (!selectedRole) {
            toast.error('역할을 선택하세요')
            return;
        }
        regularLogin({
            email,
            password,
            role: selectedRole
        })

    }

    return (
        <StyledContainer>
            <StyledCard>
                <StyledBorderLight aria-hidden="true" />
                {
                    signup ? (
                        <SignupComponent />
                    )
                        : (

                            <StyledBox as="form" noValidate onSubmit={handleLogin}>
                                <StyledHeading>
                                    <h2>로그인</h2>
                                </StyledHeading>
                                <Field label="아이디">
                                    <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
                                </Field>
                                <Field label="비밀번호">
                                    <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                                </Field>
                                <RolePicker selectedRole={selectedRole} onChange={handleRadioChage} />
                                <StyledActions>
                                    <Button type="submit" disabled={!selectedRole}>로그인</Button>
                                    <StyledKakaoLoginBtn type="button" onClick={handleKakao}>
                                        카카오 로그인
                                    </StyledKakaoLoginBtn>
                                </StyledActions>
                                <StyledSignUpGuide>
                                    신규 회원이신가요? <button type="button" onClick={hanldeSignup}>가입하기</button>
                                </StyledSignUpGuide>
                            </StyledBox>
                        )
                }
            </StyledCard>
        </StyledContainer>
    )
}

export default LandingComponent
