import styled from "styled-components";
import tw from "twin.macro";

export const StyledContainer = styled.div`
    ${tw`flex h-full w-full flex-col bg-bg text-chalk`}
`;

export const Styledupper = styled.div`
    ${tw`relative flex min-h-14 shrink-0 items-center justify-center px-4 sm:min-h-[72px]`}
    h2 { ${tw`max-w-[70%] truncate text-heading`} }
`;

export const StyledArrow = styled.div`
    ${tw`absolute left-2 text-chalk-muted transition-colors sm:left-5 hover:text-chalk motion-reduce:transition-none`}
    a { ${tw`flex h-11 w-11 items-center justify-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk`} }
`;

export const StyledMessageBox = styled.div`
    ${tw`flex min-h-0 flex-1 flex-col-reverse overflow-y-auto overflow-x-hidden bg-bg`}
   
    &::-webkit-scrollbar { width: 4px; }
    &::-webkit-scrollbar-thumb { ${tw`rounded-full bg-raised`} }
`;

export const StyledMessages = styled.div`
    ${tw`flex min-h-full shrink-0 flex-col gap-2.5 px-4 py-4 sm:px-8`}

    .empty {
        ${tw`flex flex-1 flex-col items-center justify-center gap-4 text-center text-lg text-chalk-muted`}
    }
`;

export const StyledChatPhoto = styled.div`
    ${tw`max-w-full overflow-hidden rounded-2xl bg-surface`}

    img { ${tw`block h-full w-full object-contain`} }
`;

export const StyledMessage = styled.div<{ $isMine: boolean }>`
    ${tw`flex max-w-full items-end gap-2`}
    max-width: min(84%, 520px);
    align-self: ${({ $isMine }) => ($isMine ? 'flex-end' : 'flex-start')};

    .content {
        ${tw`flex min-w-0 flex-col gap-1.5`}
        align-items: ${({ $isMine }) => ($isMine ? 'flex-end' : 'flex-start')};
    }

    .bubble {
        ${tw`min-w-0 max-w-full rounded-2xl px-4 py-2.5 text-body`}
        background: ${({ $isMine }) => ($isMine ? 'var(--text)' : 'var(--surface)')};
        color: ${({ $isMine }) => ($isMine ? 'var(--bg)' : 'var(--text)')};
        overflow-wrap: anywhere;

        p { ${tw`m-0 whitespace-pre-wrap`} }
    }

    .status {
        ${tw`shrink-0 pb-1 text-[14px] font-semibold text-accent`}
    }
`;

export const StyledSendEl = styled.div`
    ${tw`flex shrink-0 items-center gap-2 bg-bg px-3 pt-2 sm:px-8`}
    padding-bottom: max(12px, env(safe-area-inset-bottom));

    .input-wrapper {
        ${tw`relative flex h-[52px] min-w-0 flex-1 items-center rounded-xl bg-surface`}
        
        input {
            ${tw`h-full w-full bg-transparent rounded-xl px-4 text-body text-chalk placeholder:text-chalk-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-control`}
        }
    }

    .preview-overlay {
        ${tw`absolute bottom-full left-0 mb-2 flex items-center rounded-2xl bg-raised p-2`}
        img { ${tw`h-16 w-16 rounded-xl object-cover`} }
        button { ${tw`ml-1 flex h-11 w-11 items-center justify-center rounded-xl text-chalk hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk`} }
    }

    .send-btn {
        ${tw`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-primary text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chalk disabled:opacity-60 motion-reduce:transition-none`}
    }
`;

export const StyledPlus = styled.button`
    ${tw`flex h-[52px] w-11 shrink-0 items-center justify-center rounded-xl text-chalk-muted transition-colors hover:bg-raised hover:text-chalk focus-visible:outline focus-visible:outline-2 focus-visible:outline-chalk motion-reduce:transition-none`}
`;

export const StyledMessagesSkeleton = styled.div`
    ${tw`flex animate-pulse flex-col gap-2.5 motion-reduce:animate-none`}

    div { ${tw`h-11 w-3/5 rounded-2xl bg-surface`} }
    .mine { ${tw`w-1/2 self-end bg-raised`} }
    .long { ${tw`h-[76px] w-3/4`} }
`;
