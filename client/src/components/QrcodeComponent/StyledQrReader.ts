import styled from "styled-components";
import tw from "twin.macro";
import QrReader from 'react-qr-scanner';

const StyledQrReader = styled(QrReader)`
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

export default StyledQrReader
