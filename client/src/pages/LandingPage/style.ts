import tw from "twin.macro";
import styled from "styled-components";

export const StyledContainer = styled.main`
  ${tw`flex justify-center bg-bg text-chalk`}
  min-height: 100dvh;
  padding-top: env(safe-area-inset-top);
`;

export const StyledLogin = styled.div`
  ${tw`grid w-full content-center justify-items-center gap-6 px-4 py-9 lg:items-center lg:px-8 lg:py-10`}
  max-width: 1184px;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) 440px;
    gap: 72px;
  }

  @media (max-width: 1023px) {
    &:has(.signup) .copy {
      display: none;
    }
  }
`;

export const BrandingSection = styled.div`
  ${tw`grid w-full gap-3.5 text-center lg:gap-8 lg:text-left`}

  .logo {
    container-type: inline-size;
  }

  h1 {
    ${tw`whitespace-nowrap text-logo`}
    --logo-size: 76px;
    font-family: "rippedFont", sans-serif;
    font-size: min(var(--logo-size), 29cqw);
    line-height: 0.85;
  }

  .tagline {
    ${tw`text-[22px] font-extrabold leading-snug tracking-tight sm:text-[26px] lg:text-[32px]`}
    text-wrap: balance;
  }

  .description {
    ${tw`mt-3.5 hidden text-lg text-chalk-muted lg:block`}

    strong {
      ${tw`text-chalk`}
    }
  }

  .feature-pills {
    ${tw`mt-6 hidden flex-wrap gap-x-4 gap-y-1.5 text-body font-semibold text-chalk-muted lg:flex`}
  }

  @media (min-width: 640px) {
    h1 {
      --logo-size: 104px;
    }
  }

  @media (min-width: 1024px) {
    h1 {
      --logo-size: 184px;
    }
  }
`;
