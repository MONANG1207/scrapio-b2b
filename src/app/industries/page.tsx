import { CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { GsapPageMotion } from '../../components/GsapReveal';
import { Card } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'For Industries | MeltCrest',
  description: 'Sell factory scrap directly to verified recyclers with transparent pricing and two-end weighing.',
};

const PROBLEMS = [
  'Multiple middlemen take margins before scrap reaches a recycler.',
  'Plant teams rarely see live competitive pricing per kg.',
  'Pickup delays and manual weight disputes slow down yard clearance.',
];

const BENEFITS = [
  'Compare per-kg offers from verified recyclers in one view.',
  'Scheduled pickups with tracked vehicles and pickup verification codes.',
  'Weighbridge slips recorded at both pickup and delivery.',
  'Clear audit trail and documentation for every completed order.',
];

const LISTING_STEPS = [
  'Capture 1–4 clear photos of your scrap pile or containers.',
  'Select the material category, grade, and approximate weight.',
  'Choose your preferred pickup date and time window.',
  'Compare incoming recycler offers and accept the best fit.',
];

export default function IndustriesPage() {
  return (
    <GsapPageMotion>
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <div data-hero className="space-y-4">
          <span className="inline-block rounded-full bg-[#D4F7C5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#083801]">
            For Industries
          </span>
          <h1 className="text-3xl font-extrabold text-[#083801] sm:text-4xl">
            Turn industrial scrap into predictable value
          </h1>
          <p className="max-w-2xl text-base text-[#083801]/80">
            Built for manufacturing units, fabrication shops, press shops, and OEMs generating
            regular metal, plastic, or e-waste scrap.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div data-reveal>
            <Card className="h-full">
              <h2 className="text-xl font-bold text-[#C46933]">The problem today</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#083801]/80">
                {PROBLEMS.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#C46933]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div data-reveal>
            <Card className="h-full">
              <h2 className="text-xl font-bold text-[#0F6301]">With MeltCrest</h2>
              <ul className="mt-4 space-y-3 text-sm text-[#083801]/80">
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-[#0F6301]" size={18} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        <div data-reveal>
          <Card className="p-8">
            <h2 className="text-xl font-bold text-[#083801]">How listing works</h2>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2">
              {LISTING_STEPS.map((step, i) => (
                <li key={step} className="rounded-xl bg-[#F7F9F7] p-4 text-sm text-[#083801]/85">
                  <span className="font-bold text-[#0F6301]">0{i + 1}. </span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <Link
                href="/list-scrap"
                className="inline-flex rounded-xl bg-[#0F6301] px-6 py-3 text-sm font-semibold text-white hover:bg-[#083801]"
              >
                List scrap now
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </GsapPageMotion>
  );
}
