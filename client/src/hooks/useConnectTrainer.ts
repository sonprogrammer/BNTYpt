import { useMutation } from '@tanstack/react-query'
import { axiosInstance } from './useAxiosInterceptor'

const connectTrainer = async (trainerId: string) => {
  const res = await axiosInstance.post<{ newlyConnected: boolean }>('/chat', { trainerId })
  return res.data
}

export function useConnectTrainer() {
  return useMutation({ mutationFn: connectTrainer })
}
