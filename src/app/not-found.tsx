import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
      <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#D4F7C5]">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <circle cx="28" cy="28" r="22" stroke="#0F6301" strokeWidth="3" strokeDasharray="6 4" />
          <path d="M21 21L35 35M35 21L21 35" stroke="#C46933" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <p className="text-xs font-bold uppercase tracking-wider text-[#C46933]">404 · Page not found</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#083801]">This page could not be found</h1>
      <p className="mt-2 text-sm text-[#083801]/75">
        The link may be outdated or moved. Return to the MeltCrest home page.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-xl bg-[#0F6301] px-6 py-3 text-sm font-semibold text-white hover:bg-[#083801]"
      >
        Back to home
      </Link>
    </div>
  );
}
