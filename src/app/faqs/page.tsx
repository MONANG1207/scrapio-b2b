'use client';

import { ChevronDown, Search } from 'lucide-react';
import { useState } from 'react';
import { GsapPageMotion } from '../../components/GsapReveal';

type FaqGroup = 'Industry' | 'Recycler' | 'Payments';

const FAQS: { group: FaqGroup; q: string; a: string }[] = [
  {
    group: 'Industry',
    q: 'How do we list industrial scrap on MeltCrest?',
    a: 'Upload 1–4 photos of the lot, choose the material grade and approximate weight, and pick a pickup window.',
  },
  {
    group: 'Industry',
    q: 'Do we have to accept the first offer?',
    a: 'No. You can compare per-kg bids from verified recyclers and accept the one that fits best.',
  },
  {
    group: 'Recycler',
    q: 'Who can bid on industrial lots?',
    a: 'Verified recyclers, re-rolling mills, and authorised processors who complete KYC and GST verification.',
  },
  {
    group: 'Recycler',
    q: 'What if delivered scrap does not match the listing?',
    a: 'At delivery weighing, you can raise a quality or weight discrepancy with photo evidence before final settlement.',
  },
  {
    group: 'Payments',
    q: 'How are weights verified before payment?',
    a: 'Loads are weighed on a weighbridge at pickup and again at the recycler yard, with both slips recorded.',
  },
  {
    group: 'Payments',
    q: 'How do industries receive payouts?',
    a: 'Payouts settle directly via bank transfer with clear invoice and weight documentation.',
  },
];

export default function FaqsPage() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<'All' | FaqGroup>('All');
  const [openQ, setOpenQ] = useState<string | null>(FAQS[0].q);

  const filtered = FAQS.filter((item) => {
    if (group !== 'All' && item.group !== group) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
  });

  return (
    <GsapPageMotion>
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <div data-hero className="space-y-3">
          <span className="inline-block rounded-full bg-[#D4F7C5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#083801]">
            FAQs
          </span>
          <h1 className="text-3xl font-extrabold text-[#083801] sm:text-4xl">
            Frequently asked questions
          </h1>
        </div>

        <div data-hero className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#083801]/50"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search FAQs"
              className="w-full rounded-xl border border-[#B8C4C8] bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#0F6301] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'Industry', 'Recycler', 'Payments'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                  group === g
                    ? 'bg-[#0F6301] text-white'
                    : 'border border-[#B8C4C8] bg-white text-[#083801]'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.map((item) => {
            const open = openQ === item.q;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#B8C4C8]/70 bg-white px-5 py-4"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenQ(open ? null : item.q)}
                  className="flex w-full items-center justify-between gap-4 text-left font-semibold text-[#083801]"
                >
                  <span>
                    <span className="mr-2 rounded bg-[#D4F7C5] px-2 py-0.5 text-xs font-bold text-[#083801]">
                      {item.group}
                    </span>
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open ? <p className="mt-3 text-sm text-[#083801]/80">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </GsapPageMotion>
  );
}
