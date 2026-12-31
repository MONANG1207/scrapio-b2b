import Link from 'next/link';

export default function ListScrapPlaceholder() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-[#B8C4C8] bg-white p-8 text-center">
        <span className="inline-block rounded-md bg-[#D4F7C5] px-3 py-1 text-xs font-bold text-[#083801]">
          Placeholder
        </span>
        <h1 className="mt-4 text-2xl font-bold text-[#083801]">List Scrap</h1>
        <p className="mt-2 text-sm text-[#083801]/75">
          Industrial lot listing will open here once connected to the MeltCrest portal.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-[#0F6301] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
