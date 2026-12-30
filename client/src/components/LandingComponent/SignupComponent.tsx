import { FormEvent, useState } from 'react'
import { StyledActions, StyledBox, StyledEmail, StyledError, StyledHeading } from './style'
import { RolePicker } from './RolePicker'
import { ArrowLeft, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import toast from 'react-hot-toast'
import { Button } from '../ui/Button'
import { Field } from '../ui/Field'
import { useCheckEmail } from '../../hooks/useCheckEmail';
import { useSignup } from '../../hooks/useSignup';



const SignupComponent = () => {
    const [selectedRole, setSelectedRole] = useState<string>('')
    const [email, setEmail] = useState<string>('')

    const [name, setName] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [confirmPassword, setConfirmPassword] = useState<string>('')
    const [passwordMismatch, setPasswordMismatch] = useState<boolean>(false);

    const { isLoading, emailChecked, isAvailable } = useCheckEmail(email)
    const { signup } = useSignup()

    const handleRefresh = () => {
        window.location.reload()
    }




    const handleSignup = (e: FormEvent) => {
        e.preventDefault()
        if (!name.trim() || !password) {
            toast.error('이름과 비밀번호를 입력해 주세요.')
            return
        }
        if (password !== confirmPassword) {
            setPasswordMismatch(true)
            toast.error('비밀번호가 일치하지 않습니다.')
            return
        }
        if (!selectedRole) {
            toast.error('역할을 선택해주세요.')
            return
        }
        signup({ email, password, name, role: selectedRole })
    }

    return (
        <StyledBox as="form" noValidate className="signup" onSubmit={handleSignup}>
            <StyledHeading>
                <button type="button" aria-label="로그인으로 돌아가기" onClick={handleRefresh}>
                    <ArrowLeft size={24} aria-hidden="true" />
                </button>
                <h2>가입하기</h2>
            </StyledHeading>
            <StyledEmail>
                <Field label="아이디">
                    <input type="text" autoComplete="username" onChange={(e) => setEmail(e.target.value)} />
                </Field>
                {isLoading ? (
                    <Loader2 size={20} className="checking" role="img" aria-label="아이디 확인 중" />
                ) : emailChecked && isAvailable ? (
                    <CheckCircle2 size={20} className="available" role="img" aria-label="쓸 수 있는 아이디" />
                ) : emailChecked && !isAvailable ? (
                    <XCircle size={20} className="unavailable" role="img" aria-label="쓸 수 없는 아이디" />
                ) : null}
            </StyledEmail>
            <Field label="이름">
                <input type="text" autoComplete="name" onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="비밀번호">
                <input type="password" autoComplete="new-password" onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordMismatch(e.target.value !== confirmPassword);
                }} />
            </Field>
            <Field label="비밀번호 확인">
                <input type="password" autoComplete="new-password" onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setPasswordMismatch(e.target.value !== password);
                }} />
            </Field>
            {passwordMismatch && confirmPassword && (
                <StyledError role="alert">비밀번호가 일치하지 않습니다.</StyledError>
            )}
            <RolePicker selectedRole={selectedRole} onChange={(e) => setSelectedRole(e.target.value)} />
            <StyledActions>
                <Button type="submit" disabled={!isAvailable}>가입하기</Button>
            </StyledActions>
        </StyledBox>
    )
}

export default SignupComponent
