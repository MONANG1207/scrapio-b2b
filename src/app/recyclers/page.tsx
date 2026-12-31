import { CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GsapPageMotion } from '../../components/GsapReveal';
import { Card } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'For Recyclers | MeltCrest',
  description: 'Source verified industrial scrap lots directly from factories with clear pickup logistics.',
};

const RECYCLER_FLOW = [
  {
    title: 'Find verified listings',
    desc: 'Filter active lots by material grade (copper, steel, aluminium, plastic, e-waste) and distance from your yard.',
  },
  {
    title: 'Submit transparent offers',
    desc: 'Enter your per-kg price and validity window. See estimated material and transport costs upfront.',
  },
  {
    title: 'Track pickups & verify weight',
    desc: 'Follow vehicle dispatch, inspect delivery weight slips, and confirm grade quality before final settlement.',
  },
];

export default function RecyclersPage() {
  return (
    <GsapPageMotion>
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div data-hero className="space-y-4">
          <span className="inline-block rounded-full bg-[#C46933]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C46933]">
            For Recyclers
          </span>
          <h1 className="text-3xl font-extrabold text-[#083801] sm:text-4xl">
            Consistent factory-direct scrap supply
          </h1>
          <p className="max-w-2xl text-base text-[#083801]/80">
            Designed for re-rolling mills, smelters, and authorised recyclers looking for clean,
            documented industrial lots.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {RECYCLER_FLOW.map((item) => (
            <div key={item.title} data-reveal>
              <Card className="h-full">
                <CheckCircle2 className="text-[#0F6301]" size={22} />
                <h2 className="mt-4 text-lg font-bold text-[#083801]">{item.title}</h2>
                <p className="mt-2 text-sm text-[#083801]/75">{item.desc}</p>
              </Card>
            </div>
          ))}
        </div>

        <div data-reveal className="rounded-3xl bg-[#083801] p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold">Start sourcing directly</h2>
          <p className="mt-2 text-sm text-[#D4F7C5]">
            Log in to your recycler account or explore accepted industrial material categories.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-[#D4F7C5] px-6 py-3 text-sm font-bold text-[#083801] hover:bg-white"
            >
              Login as recycler
            </Link>
            <Link
              href="/materials"
              className="rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              View materials
            </Link>
          </div>
        </div>
      </div>
    </GsapPageMotion>
  );
}
