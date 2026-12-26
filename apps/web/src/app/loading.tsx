export default function Loading() {
  return (
    <div className="min-h-screen bg-[#ffffff]">
      {/* Top shimmer progress bar */}
      <div className="fixed left-0 top-0 z-[100] h-[2.5px] w-full overflow-hidden bg-transparent">
        <div
          className="h-full w-1/3 rounded-full bg-[#0d9488]"
          style={{
            animation: 'navProgressSlide 1.1s cubic-bezier(0.22, 1, 0.36, 1) infinite',
          }}
        />
      </div>

      {/* Subtle clean skeleton */}
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="h-4 w-32 animate-pulse rounded-full bg-[#f0eee8]" />
        <div className="mt-6 h-14 w-3/4 max-w-2xl animate-pulse rounded-2xl bg-[#f0eee8]" />
        <div className="mt-4 h-5 w-1/2 max-w-lg animate-pulse rounded-full bg-[#f4f2ec]" />
        <div className="mt-10 h-64 w-full animate-pulse rounded-[28px] bg-[#f7f6f2]" />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="h-48 animate-pulse rounded-[24px] bg-[#f7f6f2]" />
          <div className="h-48 animate-pulse rounded-[24px] bg-[#f7f6f2]" />
          <div className="h-48 animate-pulse rounded-[24px] bg-[#f7f6f2]" />
        </div>
      </div>
    </div>
  );
}
