import { useQuery } from '@tanstack/react-query'
import { axiosInstance } from './useAxiosInterceptor'

export interface CheckInInfo {
  trainerName: string
  isConnected: boolean
  ptCount: number
  recentCheckInAt: string | null
}

const getCheckIn = async (trainerId: string) => {
  const res = await axiosInstance.get<CheckInInfo>(`/chat/pt/check-in/${encodeURIComponent(trainerId)}`)
  return res.data
}

export function useGetCheckIn(trainerId: string, enabled: boolean) {
  return useQuery({
    queryKey: ['checkIn', trainerId],
    queryFn: () => getCheckIn(trainerId),
    gcTime: 0,
    retry: 1,
    enabled,
  })
}
