import React, { useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { StyledArrow, StyledContainer, StyledMessage, StyledPlus, StyledSendEl, Styledupper } from './style'
import { SendHorizontal, Image as ImageIcon, MessageSquareText, ArrowLeft, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import toast from 'react-hot-toast'

import { BeatLoader } from 'react-spinners';
import { useGetChatRoom } from '../../hooks/useGetChatRoom';
import { useGetChatMsgs } from '../../hooks/useGetChatMsgs';
import { useChatRealtime } from '../../hooks/useChatRealtime';
import { useSendChatMsg } from '../../hooks/useSendChatMsg';
import { userState } from '../../state/userState';
import { ChatMessagesSkeleton } from './ChatMessagesSkeleton';
import { ChatPhoto } from './ChatPhoto';
import { MessageBox } from './MessageBox';



const ChatRoomComponent = () => {
    const { chatRoomId } = useParams<{ chatRoomId: string }>()

    const [input, setInput] = useState<string>('')
    const user = useRecoilValue(userState)

    const messageBoxRef = useRef<HTMLDivElement>(null)
    const fileInputRef = useRef<HTMLInputElement>(null);
    const inputFocusRef = useRef<HTMLInputElement>(null)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [preview, setPreview] = useState<string | null>(null)


    const { data: room, isPending: isRoomPending } = useGetChatRoom(chatRoomId)
    const { data: messages = [], isPending: isMsgPending } = useGetChatMsgs(room?._id)

    useChatRealtime(room?._id)

    const { mutateAsync: sendMsg, isPending: isSending } = useSendChatMsg()

    useEffect(() => {
        inputFocusRef.current?.focus()

    }, [])


    useEffect(() => {
        if (messageBoxRef.current) {
            messageBoxRef.current.scrollIntoView({ behavior: 'smooth' })
        }
    }, [messages])



    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value)
    }
    const handleSendMessage = async () => {
        if (isSending || (!input.trim() && !selectedFile) || !room || !user?.objectId) return

        try {
            await sendMsg({ chatRoomId: room._id, text: input, file: selectedFile })
            setInput('')
            setSelectedFile(null)
            setPreview(null)

        } catch (error) {
            console.error('Error sending message:', error);
            toast.error('메시지를 보내지 못했어요. 다시 시도해 주세요.')
        }

    }

    const handlePlusClick = () => fileInputRef.current?.click()


    const handleFilePreview = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) return
        const file = e.target.files[0]
        setSelectedFile(file)
        setPreview(URL.createObjectURL(file))
        e.target.value = ''

    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault();
            handleSendMessage();
        }
    }

    if (room === null) return <Navigate to="/chat" replace />

    return (
        <StyledContainer>
            <Styledupper>
                <StyledArrow>
                    <Link to='/chat' aria-label="채팅 목록으로">
                        <ArrowLeft size={24} aria-hidden="true" />
                    </Link>
                </StyledArrow>
                <h2>{room?.opponentName}</h2>
            </Styledupper>

            <MessageBox>
                {isRoomPending || isMsgPending ? (
                    <ChatMessagesSkeleton />
                ) : messages.length > 0 ? (
                    messages.map((message, i) => (
                        <StyledMessage key={i} $isMine={message.isMine}>
                            {message.isMine && (
                                <span className="status">
                                    {message.readBy?.some(id => id !== user?.objectId) ? '' : '1'}
                                </span>
                            )}
                            <div className="content">
                                {message.type === 'media' && (
                                    <ChatPhoto url={message.data} width={message.width} height={message.height} />
                                )}
                                {message.text?.trim() && (
                                    <div className="bubble">
                                        <p>{message.text}</p>
                                    </div>
                                )}
                            </div>
                        </StyledMessage>
                    ))
                ) : (
                    <div className="empty">
                        <MessageSquareText size={40} aria-hidden="true" />
                        <p>아직 대화가 없어요. 첫 메시지를 보내 보세요.</p>
                    </div>
                )}
                <div ref={messageBoxRef} />
            </MessageBox>

            <StyledSendEl>
                <StyledPlus type="button" aria-label="사진 보내기" onClick={handlePlusClick}>
                    <ImageIcon size={24} aria-hidden="true" />
                </StyledPlus>

                <div className="input-wrapper">
                    <input
                        type="text"
                        aria-label="메시지"
                        placeholder="메시지를 입력하세요"
                        value={input}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        ref={inputFocusRef}
                    />
                    {preview && (
                        <div className="preview-overlay">
                            <img src={preview} alt="첨부할 사진" />
                            <button type="button" aria-label="첨부 사진 취소" onClick={() => { setSelectedFile(null); setPreview(null); }}><X size={20} aria-hidden="true" /></button>
                        </div>
                    )}
                </div>

                <input type="file" ref={fileInputRef} onChange={handleFilePreview} className='hidden' accept='image/*,video/*' />
                <button
                    type="button"
                    aria-label="메시지 보내기"
                    className="send-btn"
                    onClick={handleSendMessage}
                    disabled={isSending}
                >
                    {isSending ? (
                        <BeatLoader color="#fff" size={5} />
                    ) : (
                        <SendHorizontal size={20} />
                    )}
                </button>
            </StyledSendEl>
        </StyledContainer>
    )
}

export default ChatRoomComponent
