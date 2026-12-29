import { Suspense, type ReactNode } from 'react'
import { useRecoilValue } from 'recoil'
import { isAuthLoadingState } from '../../state/userState'

interface PageLoaderProps {
  skeleton: ReactNode
  children: ReactNode
}

export function PageLoader({ skeleton, children }: PageLoaderProps) {
  const isAuthLoading = useRecoilValue(isAuthLoadingState)

  if (isAuthLoading) return <>{skeleton}</>

  return <Suspense fallback={skeleton}>{children}</Suspense>
}
