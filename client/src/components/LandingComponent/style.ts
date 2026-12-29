import styled, { keyframes } from "styled-components";
import tw from "twin.macro";

export const StyledContainer = styled.div`
  ${tw`flex w-full justify-center`}
`;

const turn = keyframes`
  from {
    transform: translate(-50%, -50%) rotate(0);
  }

  to {
    transform: translate(-50%, -50%) rotate(1turn);
  }
`;

export const StyledCard = styled.div`
  ${tw`relative isolate w-full max-w-[480px]`}
`;

export const StyledBorderLight = styled.span`
  ${tw`absolute -z-10 overflow-hidden`}
  inset: -2px;
  border-radius: 26px;
  container-type: size;
  background: rgb(229 56 59 / 0.1);
  filter: drop-shadow(0 0 3px var(--logo)) drop-shadow(0 0 16px var(--logo));

  &::before {
    ${tw`absolute left-1/2 top-1/2`}
    content: "";
    width: 142cqmax;
    aspect-ratio: 1;
    background: conic-gradient(transparent 45%, var(--logo) 78% 94%, transparent);
    animation: ${turn} 3.5s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    background: var(--logo);

    &::before {
      display: none;
    }
  }
`;

export const StyledBox = styled.div`
  ${tw`flex w-full flex-col gap-4 rounded-3xl bg-surface px-5 py-6 sm:px-10 sm:py-9`}
`;

export const StyledHeading = styled.div`
  ${tw`flex min-h-11 items-center gap-1`}

  h2 {
    ${tw`text-[28px] font-extrabold leading-tight tracking-tight`}
  }

  button {
    ${tw`-ml-3 flex h-11 w-11 items-center justify-center rounded-xl transition-colors hover:bg-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk motion-reduce:transition-none`}
  }
`;

export const StyledRadios = styled.fieldset`
  ${tw`grid grid-cols-2 gap-2.5`}

  legend {
    ${tw`pb-2 text-body font-semibold`}
  }

  label {
    ${tw`relative flex h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-control text-body font-semibold text-chalk-muted transition-colors hover:text-chalk motion-reduce:transition-none`}
  }

  label:has(:focus-visible) {
    outline: 2px solid var(--text);
    outline-offset: 2px;
  }

  label.selected {
    ${tw`border-2 border-chalk bg-raised font-bold text-chalk`}
  }

  input {
    ${tw`sr-only`}
  }
`;

export const StyledActions = styled.div`
  ${tw`mt-1 flex flex-col gap-2.5`}

  button {
    ${tw`w-full text-[17px] font-bold`}
    min-height: 54px;
  }
`;

export const StyledKakaoLoginBtn = styled.button`
  ${tw`rounded-xl transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk motion-reduce:transition-none`}
  background: #fee500;
  color: #191919;

  &:hover {
    background: #f2da00;
  }
`;

export const StyledSignUpGuide = styled.p`
  ${tw`text-center text-body text-chalk-muted`}

  button {
    ${tw`min-h-11 rounded px-1 font-bold text-chalk underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk`}
  }
`;

export const StyledEmail = styled.div`
  ${tw`relative`}

  && input {
    padding-right: 48px;
  }

  svg {
    ${tw`absolute bottom-4 right-3.5 text-chalk-muted`}
  }

  .available {
    ${tw`text-ok`}
  }

  .unavailable {
    ${tw`text-accent`}
  }

  .checking {
    ${tw`animate-spin`}
  }
`;

export const StyledError = styled.p`
  ${tw`text-body font-semibold text-accent`}
`;
