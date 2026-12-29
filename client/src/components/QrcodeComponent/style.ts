import styled from "styled-components";
import tw from "twin.macro";
import QrReader from 'react-qr-scanner';

export const StyledQrReader = styled(QrReader)`
    ${tw`
        p-0
        m-0
        box-border
    `}
    video{
        width: 100%;
        height: 100%;
        object-fit: contain;
    }
`;

export const StyledCameraGuide = styled.ol`
    ${tw`mt-4 flex list-decimal flex-col gap-3 pl-6 text-body text-chalk`}
    word-break: keep-all;
    overflow-wrap: anywhere;
`;

export const StyledQrBox = styled.div`
    ${tw`flex h-[232px] w-[232px] items-center justify-center rounded-2xl bg-white p-5 text-center text-body text-bg sm:h-[300px] sm:w-[300px] sm:p-6 lg:h-[320px] lg:w-[320px]`}
`;
