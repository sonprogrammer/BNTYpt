import { lazy, Suspense, useEffect } from 'react'
import { ScanLine } from 'lucide-react'
import { useQrCheckIn } from '../../hooks/useQrCheckIn';
import { CameraErrorSheet } from './CameraErrorSheet';
import { QrReader } from './QrReader';
import { createPortal } from 'react-dom';
import { Button } from '../ui/Button';
import { StyledQrBox } from './style';
import { getCheckInPath } from '../../utils/checkIn';

const QRCodeCanvas = lazy(() => import('qrcode.react').then(module => ({ default: module.QRCodeCanvas })))
interface QrcodeComponentProps {
    role: string | null;
}

const videoConstraints = {
    audio: false,
    video: {
        facingMode: 'environment'
    }
}


const QrcodeComponent = ({ role }: QrcodeComponentProps) => {
    const { user, isScanning, isCameraOpen, cameraError, handleResult, handleQrError, openCamera, closeCamera, closeCameraError } = useQrCheckIn()

    useEffect(() => {
        if (!isCameraOpen) return
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && !isScanning) closeCamera()
        }
        document.addEventListener('keydown', handleKeyDown)
        return () => {
            document.body.style.overflow = previousOverflow
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isCameraOpen, isScanning, closeCamera])


    return (
        <>
            {role === 'trainer' ? (
                <StyledQrBox>
                    <Suspense fallback={<p role="status">QR을 불러오고 있어요.</p>}>
                        {user.role === 'trainer' && user.objectId ? (
                            <QRCodeCanvas value={`${window.location.origin}${getCheckInPath(user.objectId)}`} size={272} style={{ width: '100%', height: '100%' }} role="img" aria-label="수업 체크인 QR 코드" />
                        ) : (
                            <p>로그인 정보를 확인해 주세요.</p>
                        )}
                    </Suspense>
                </StyledQrBox>
            ) : role === 'member' ? (
                <Button variant="dark" onClick={openCamera}>
                    <ScanLine size={20} aria-hidden="true" />
                    QR 스캔하기
                </Button>
            ) : null}

            {role === 'member' && isCameraOpen && createPortal(
                <QrReader
                    closeCamera={closeCamera}
                    isScanning={isScanning}
                    handleResult={handleResult}
                    handleQrError={handleQrError}
                    videoConstraints={videoConstraints}
                />,
                document.body
            )}

            {cameraError && <CameraErrorSheet error={cameraError} onRetry={openCamera} onClose={closeCameraError} />}
        </>
    )
}


export default QrcodeComponent


