import { ChangeEventHandler } from 'react'
import { Check } from 'lucide-react'
import { StyledRadios } from './style'

const roles = [
    { value: 'trainer', label: '트레이너' },
    { value: 'member', label: '회원' },
]

interface RolePickerProps {
    selectedRole: string | null
    onChange: ChangeEventHandler<HTMLInputElement>
}

export function RolePicker({ selectedRole, onChange }: RolePickerProps) {
    return (
        <StyledRadios>
            <legend>역할</legend>
            {roles.map(({ value, label }) => (
                <label key={value} className={selectedRole === value ? 'selected' : undefined}>
                    <input type="radio" name="role" value={value} onChange={onChange} />
                    {selectedRole === value && <Check size={20} strokeWidth={2.5} aria-hidden="true" />}
                    {label}
                </label>
            ))}
        </StyledRadios>
    )
}
