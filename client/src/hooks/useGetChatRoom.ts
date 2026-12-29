
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./useAxiosInterceptor";
import { useRecoilValue } from "recoil";
import { userState } from "../state/userState";


interface ChatRoom {
    _id: string;
    memberId?: string;
    trainerId?: string;
    opponentName?: string;
}

interface ChatRoomRes{
    chatRooms: ChatRoom[]
}

const getChatRoom = async(chatRoomId: string) => {
    const res = await axiosInstance.get<ChatRoomRes>(`/chat/chatrooms`)
    return res.data.chatRooms.find(room => room._id === chatRoomId) ?? null
}

export function useGetChatRoom(chatRoomId?: string){
    const user = useRecoilValue(userState)
    return useQuery({
        queryKey: ['chatRoom', user.objectId, chatRoomId],
        queryFn: () => getChatRoom(chatRoomId!),
        enabled:!!chatRoomId && !!user.objectId
    })
}