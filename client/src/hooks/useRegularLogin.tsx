
import axios from "axios";
import toast from "react-hot-toast";
import { useSetRecoilState } from "recoil";

import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { userState, accessTokenState } from "../state/userState";
import { axiosInstance } from "./useAxiosInterceptor";
import { getReturnPath } from "../utils/checkIn";

interface RegularLoginParams {
    email: string;
    password: string;
    role: string
}

interface RegularLoginResponse {
    success: boolean;
    message?: string;
    user: {
        email: string;
        name: string;
        role: string;
        objectId: string;
        ptCount: number;
        token: string;
    };
}

const regularLogin = async ({ email, password, role }: RegularLoginParams) => {
    const res = await axiosInstance.post<RegularLoginResponse>(`/user/login/regular`, {
        email, password, role
    }, { withCredentials: true })
    return res.data
}


export const useRegularLogin = () => {
    const setUser = useSetRecoilState(userState);
    const setAccessToken = useSetRecoilState(accessTokenState)
    const navigate = useNavigate();

    return useMutation({
        mutationFn: regularLogin,
        onSuccess: (data) => {
            if (!data.success) {
                toast.error(data.message ?? '로그인에 실패했습니다')
                return
            }

            const newUser = {
                email: data.user.email,
                name: data.user.name,
                role: data.user.role,
                objectId: data.user.objectId,
                ptCount: data.user.ptCount,
            }

            setUser(newUser)
            setAccessToken(data.user.token)
            navigate(getReturnPath())
        },
        onError: (error) => {
            console.error('login failed', error)
            const message = axios.isAxiosError<{ message?: string }>(error) && error.response?.status === 400
                ? error.response.data.message
                : undefined
            toast.error(message ?? '로그인하지 못했어요. 잠시 후 다시 시도해 주세요.')
        }
    })
}