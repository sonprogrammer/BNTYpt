import styled from "styled-components";
import tw from "twin.macro";

export const StyledContainer = styled.main`
  ${tw`flex flex-col items-center justify-center bg-bg px-4 text-center`}
  min-height: 100dvh;
`;

export const StyledText = styled.h1`
  ${tw`mt-8 text-title text-chalk`}
`;

export const StyledSubText = styled.p`
  ${tw`mb-6 mt-2 text-body text-chalk-muted`}
`;
