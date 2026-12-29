import { ReactNode } from 'react'

interface PageHeadingProps {
  title: ReactNode
  action?: ReactNode
}

export function PageHeading({ title, action }: PageHeadingProps) {
  return (
    <div className="flex min-h-[72px] w-full shrink-0 items-center justify-between gap-2 px-4 pb-2 pt-4 sm:px-8 sm:min-h-[88px] sm:pb-4 sm:pt-6 lg:min-h-24 lg:pt-8">
      <h1 className="min-w-0 text-title">{title}</h1>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
