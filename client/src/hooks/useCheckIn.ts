import axios from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRecoilState } from 'recoil'
import { userState } from '../state/userState'
import { axiosInstance } from './useAxiosInterceptor'

interface CheckInParams {
  trainerId: string
  confirmedCheckInAt?: string | null
}

interface CheckInRes {
  ptCount: number
  checkedInAt: string
}

const postCheckIn = async (params: CheckInParams) => {
  const res = await axiosInstance.post<CheckInRes>('/chat/pt/check-in', params)
  return res.data
}

export const isRecentCheckInError = (error: unknown) =>
  axios.isAxiosError<{ code?: string }>(error) && error.response?.data.code === 'RECENT_CHECK_IN'

export function useCheckIn() {
  const [user, setUser] = useRecoilState(userState)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: postCheckIn,
    onSuccess: ({ ptCount }) => {
      queryClient.setQueryData(
        ['userPtCount', user.objectId],
        (previous: { success: boolean; message?: string; data?: number } | undefined) => ({
          ...previous,
          success: true,
          data: ptCount,
        })
      )
      setUser(prev => ({ ...prev, ptCount }))
    },
  })
}
