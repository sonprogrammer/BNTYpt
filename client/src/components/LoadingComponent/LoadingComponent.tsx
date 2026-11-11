export function LoadingComponent() {
    return (
        <div
            role="status"
            aria-label="화면을 불러오는 중"
            className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#111111]"
        >

            <div className="relative flex w-full max-w-[280px] flex-col items-center px-5">
                <h1 className="mb-6 text-5xl font-black text-red-500 tracking-wide">
                    BNTY
                </h1>
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-2/3 animate-[loading-slide_1.5s_ease-in-out_infinite] rounded-full bg-red-500 shadow-[0_0_12px_#8b5cf6]" />
                </div>
                <p className="mt-6 text-sm tracking-wide text-gray-400">
                    BNTY를 불러오는 중이에요
                </p>
            </div>
            <style>{`
        @keyframes loading-slide {
          0% { transform: translateX(-110%) }
          100% { transform: translateX(310%) }
        }
      `}</style>
        </div>
    )
}