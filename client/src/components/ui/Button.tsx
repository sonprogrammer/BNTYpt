import { ButtonHTMLAttributes } from 'react'

const variants = {
  primary: 'bg-primary text-white enabled:hover:bg-primary-hover enabled:active:bg-primary-hover',
  secondary: 'bg-raised text-chalk enabled:hover:bg-line',
  quiet: 'text-chalk enabled:hover:bg-raised',
  dark: 'bg-bg text-chalk enabled:hover:bg-surface',
  danger: 'border border-accent text-accent enabled:hover:bg-raised',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
}

export function Button({ variant = 'primary', type = 'button', className = '', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-xl px-5 text-base font-semibold transition-colors duration-[160ms] ease-out motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk disabled:cursor-not-allowed disabled:border-transparent disabled:bg-raised disabled:text-chalk-muted ${variants[variant]} ${className}`}
    />
  )
}
