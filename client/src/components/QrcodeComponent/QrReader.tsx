import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { ComponentProps } from 'react'
import type StyledQrReader from './StyledQrReader'

type QrReaderProps = ComponentProps<typeof StyledQrReader>

interface QrScannerModalProps {
  closeCamera: () => void
  isScanning: boolean
  handleResult: QrReaderProps['onScan']
  handleQrError: QrReaderProps['onError']
  videoConstraints: QrReaderProps['constraints']
}


export function QrReader({closeCamera, isScanning, handleQrError, handleResult, videoConstraints}: QrScannerModalProps) {
    const [Scanner, setScanner] = useState<typeof StyledQrReader | null>(null)

    useEffect(() => {
        let isOpen = true
        import('./StyledQrReader')
            .then(module => { if (isOpen) setScanner(() => module.default) })
            .catch(error => { if (isOpen) handleQrError?.(error) })
        return () => { isOpen = false }
    }, [handleQrError])

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qr-scanner-title"
            className="fixed inset-0 z-[9999] flex h-[100dvh] flex-col overflow-hidden bg-bg text-chalk"
        >
            <header className="flex shrink-0 items-center justify-between px-4 pb-2 pt-[max(8px,env(safe-area-inset-top))] sm:px-8">
                <h2 id="qr-scanner-title" className="text-heading">
                    QR 체크인
                </h2>
                <button
                    type="button"
                    onClick={closeCamera}
                    disabled={isScanning}
                    autoFocus
                    aria-label="카메라 닫기"
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-chalk transition-colors duration-[160ms] ease-out enabled:hover:bg-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk disabled:cursor-not-allowed disabled:bg-raised disabled:text-chalk-muted motion-reduce:transition-none"
                >
                    <X size={20} aria-hidden="true" />
                </button>
            </header>

            <div className="relative min-h-0 flex-1 overflow-hidden bg-black [container-type:size]">
                <div className="absolute inset-0 [&>div]:!h-full [&>div]:!w-full [&_video]:!h-full [&_video]:!w-full [&_video]:!object-cover">
                    {Scanner ? (
                        <Scanner
                            onScan={handleResult}
                            delay={500}
                            onError={handleQrError}
                            constraints={videoConstraints}
                        />
                    ) : (
                        <div role="status" className="flex h-full items-center justify-center text-body text-chalk-muted">
                            카메라를 준비하고 있어요.
                        </div>
                    )}
                </div>

                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <div className="relative aspect-square w-[min(70%,300px,calc(100cqh-32px))]">
                        <span className="absolute left-0 top-0 h-8 w-8 rounded-tl-lg border-l-[3px] border-t-[3px] border-chalk" />
                        <span className="absolute right-0 top-0 h-8 w-8 rounded-tr-lg border-r-[3px] border-t-[3px] border-chalk" />
                        <span className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-lg border-b-[3px] border-l-[3px] border-chalk" />
                        <span className="absolute bottom-0 right-0 h-8 w-8 rounded-br-lg border-b-[3px] border-r-[3px] border-chalk" />
                    </div>
                </div>

                {isScanning && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-control border-t-chalk motion-reduce:animate-none" />
                    </div>
                )}
            </div>

            <footer className="shrink-0 px-4 pb-[calc(16px+env(safe-area-inset-bottom))] pt-4 text-center sm:px-8">
                <p role="status" className="text-heading">
                    {isScanning ? '수업 정보를 처리하고 있어요' : '트레이너의 QR 코드를 맞춰주세요'}
                </p>
                <p className="mx-auto mt-2 max-w-[480px] text-balance text-body text-chalk-muted">
                    처음 스캔하면 트레이너와 연결돼요. 이미 연결된 트레이너라면 PT 1회가 차감돼요.
                </p>
            </footer>
        </div>
    )
}
