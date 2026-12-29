import { useRef, useState } from 'react'
import { useRecoilState } from 'recoil'
import toast from 'react-hot-toast'
import { axiosInstance } from "./useAxiosInterceptor";
import { userState } from '../state/userState'
import axios from 'axios';
import { useQueryClient } from '@tanstack/react-query'

interface ScanResult {
    text: string
}

export type CameraError = 'denied' | 'unavailable'

export function useQrCheckIn() {
    const [user, setUser] = useRecoilState(userState)
    const [isScanning, setIsScanning] = useState(false)
    const [isCameraOpen, setIsCameraOpen] = useState(false)
    const [cameraError, setCameraError] = useState<CameraError | null>(null)
    const scanLock = useRef(false)
    const requesting = useRef(false)
    const queryClient = useQueryClient()

    const handleScan = async (trainerId: string) => {
        if (scanLock.current || !trainerId) return
        if (!user.objectId || user.role !== 'member') {
            toast.error('회원용 입니다.')
            return
        }
        scanLock.current = true
        setIsScanning(true)
        requesting.current = true
        try {
            const { data } = await axiosInstance.post('/chat', { trainerId })
            if (data.newlyConnected) {
                toast.success('트레이너 연결이 완료 되었습니다.')
            } else {
                const res = await axiosInstance.post<{ ptCount: number }>('/chat/pt/check-in', { trainerId })
                const ptCount = res.data.ptCount
                queryClient.setQueryData(
                    ['userPtCount', user.objectId],
                    (previous: { success: boolean; message?: string; data?: number } | undefined) => ({
                        ...previous,
                        success: true,
                        data: ptCount
                    })
                )
                setUser(prev => ({
                    ...prev,
                    ptCount: res.data.ptCount
                }))
                toast.success('수업 시작')
            }
            setIsCameraOpen(false)
        } catch (error) {
            console.error('QR 체크인 실패', error)
            const message = axios.isAxiosError<{ message?: string }>(error) ? error.response?.data.message : undefined
            setIsCameraOpen(false)
            toast.error(message || '처리에 실패했습니다. 잠시 후 다시 시도해주세요.')
        } finally {
            setIsScanning(false)
            requesting.current = false
        }
    }
    const handleResult = (result: ScanResult | null) => {
        if (result?.text) {
            void handleScan(result.text)
        }
    }
    const handleQrError = (error: unknown) => {
        console.error('QR 카메라 오류', error)
        setIsCameraOpen(false)
        setCameraError(error instanceof Error && error.name === 'NotAllowedError' ? 'denied' : 'unavailable')
    }
    const openCamera = () => {
        if (requesting.current) return
        if (!navigator.mediaDevices) {
            setCameraError('unavailable')
            return
        }
        scanLock.current = false
        setCameraError(null)
        setIsCameraOpen(true)
    }
    const closeCamera = () => {
        if (requesting.current) return
        setIsCameraOpen(false)
    }

    const closeCameraError = () => setCameraError(null)

    return { user, isScanning, isCameraOpen, cameraError, handleResult, handleQrError, openCamera, closeCamera, closeCameraError }
}