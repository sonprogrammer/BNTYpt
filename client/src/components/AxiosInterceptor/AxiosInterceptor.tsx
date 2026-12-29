import type { ReactNode } from "react"
import { useAxiosInterceptor } from "../../hooks/useAxiosInterceptor"

export const AxiosInterceptor = ({ children }: { children: ReactNode }) => {
  useAxiosInterceptor()
  return <>{children}</>
}
