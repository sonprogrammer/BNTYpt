import { ChevronDown } from 'lucide-react'
import { isValidElement, ReactNode } from 'react'
import './Field.css'

interface FieldProps {
  label: string
  children: ReactNode
}

export function Field({ label, children }: FieldProps) {
  const isSelect = isValidElement(children) && children.type === 'select'

  return (
    <label className={`field gap-2 text-body font-semibold text-chalk ${isSelect ? 'grid grid-cols-1' : 'flex flex-col'}`}>
      <span>{label}</span>
      {children}
      {isSelect && (
        <ChevronDown
          aria-hidden="true"
          size={20}
          className="pointer-events-none col-start-1 row-start-2 me-3 self-center justify-self-end"
        />
      )}
    </label>
  )
}
