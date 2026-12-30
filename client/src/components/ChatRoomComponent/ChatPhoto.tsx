import { StyledChatPhoto } from './style'

interface ChatPhotoProps {
    url?: string
    width?: number
    height?: number
}

const MAX_WIDTH = 280

export function ChatPhoto({ url, width, height }: ChatPhotoProps) {
    const ratio = width && height ? width / height : 1

    return (
        <StyledChatPhoto
            style={{
                aspectRatio: ratio,
                width: `min(${Math.min(width || MAX_WIDTH, MAX_WIDTH)}px, 60dvh * ${ratio})`,
            }}
        >
            <img
                src={url?.replace('/image/upload/', '/image/upload/f_auto,q_auto,c_limit,w_600/')}
                alt="보낸 사진"
                decoding="async"
            />
        </StyledChatPhoto>
    )
}
