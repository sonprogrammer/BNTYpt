import { ReactNode, useId } from 'react'
import Dialog from '@mui/material/Dialog'
import { X } from 'lucide-react'

interface SheetProps {
  open: boolean
  title: string
  layout?: 'sheet' | 'dialog'
  description?: string
  onClose: () => void
  children?: ReactNode
  actions?: ReactNode
}

export function Sheet({ open, title, layout = 'sheet', description, onClose, children, actions }: SheetProps) {
  const titleId = useId()
  const descriptionId = useId()
  const isDialog = layout === 'dialog'

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      maxWidth={false}
      transitionDuration={200}
      slotProps={{ backdrop: { sx: { backgroundColor: 'rgba(8, 8, 10, 0.72)' } } }}
      sx={[
        {
          '@keyframes sheet-enter': {
            from: { transform: 'translateY(24px)' },
            to: { transform: 'translateY(0)' },
          },
          '& .MuiDialog-container': {
            alignItems: isDialog ? 'center' : 'flex-end',
            justifyContent: isDialog ? 'center' : undefined,
          },
          '& .MuiDialog-paper': {
            margin: isDialog ? '16px' : 0,
            width: isDialog ? 'calc(100% - 32px)' : '100%',
            maxWidth: isDialog ? 440 : 560,
            maxHeight: '92dvh',
            paddingBottom: isDialog ? 0 : 'env(safe-area-inset-bottom)',
            borderRadius: isDialog ? '24px' : '24px 24px 0 0',
            backgroundColor: 'var(--surface)',
            color: 'var(--text)',
            boxShadow: 'none',
            overflow: 'hidden',
            animation: isDialog ? 'none' : 'sheet-enter 200ms ease-out',
          },
        },
        {
          '@media (min-width: 640px)': {
            '& .MuiDialog-container': { alignItems: 'center' },
            '& .MuiDialog-paper': {
              width: 'calc(100% - 64px)',
              paddingBottom: 0,
              borderRadius: '24px',
              animation: 'none',
            },
          },
        },
        {
          '@media (prefers-reduced-motion: reduce)': {
            '& .MuiDialog-paper': { animation: 'none' },
            '& .MuiDialog-container, & .MuiBackdrop-root': { transitionDuration: '0ms !important' },
          },
        },
      ]}
    >
      <div className="flex shrink-0 items-start justify-between gap-2 px-4 pt-3 sm:px-6 sm:pt-4">
        <h2 id={titleId} className="min-w-0 py-2 text-heading">{title}</h2>
        <button
          type="button"
          aria-label="닫기"
          onClick={onClose}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-chalk-muted transition-colors duration-[160ms] ease-out hover:bg-raised hover:text-chalk focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk motion-reduce:transition-none"
        >
          <X aria-hidden="true" size={20} />
        </button>
      </div>
      {(description || children) && (
        <div className="min-h-0 overflow-y-auto px-4 pb-4 pt-2 sm:px-6">
          {description && <p id={descriptionId} className="text-body text-chalk-muted">{description}</p>}
          {children}
        </div>
      )}
      {actions && (
        <div className="shrink-0 border-t border-line px-4 py-4 sm:px-6">{actions}</div>
      )}
    </Dialog>
  )
}
