import type { Metadata } from 'next';
import Link from 'next/link';
import { GsapPageMotion } from '../../components/GsapReveal';
import { Card } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'How it works | MeltCrest',
  description: 'List, Offer, Compare, Pickup, Weigh, and Pay — a 6-stage timeline for industries and recyclers.',
};

const TIMELINE = [
  {
    stage: '01 · List',
    industry: 'Post photos, material grade, approximate weight, and pickup slot.',
    recycler: 'Receive alerts for newly verified lots matching your material preferences.',
  },
  {
    stage: '02 · Offer',
    industry: 'Wait for verified recyclers to submit transparent per-kg bids.',
    recycler: 'Inspect photos and distance, then submit a binding per-kg offer.',
  },
  {
    stage: '03 · Compare',
    industry: 'Review offers side by side with clear net payout estimates.',
    recycler: 'Get notified immediately when an industry accepts your offer.',
  },
  {
    stage: '04 · Pickup',
    industry: 'Share the pickup verification code when the assigned vehicle arrives.',
    recycler: 'Track the vehicle from factory dispatch to your receiving yard.',
  },
  {
    stage: '05 · Weigh',
    industry: 'Record the first weighbridge slip at pickup for full transparency.',
    recycler: 'Weigh the incoming load at your yard and confirm grade accuracy.',
  },
  {
    stage: '06 · Pay',
    industry: 'Receive settlement directly after delivery confirmation.',
    recycler: 'Settle the exact confirmed weight with clear GST documentation.',
  },
];

export default function HowItWorksPage() {
  return (
    <GsapPageMotion>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div data-hero className="space-y-3">
          <span className="inline-block rounded-full bg-[#D4F7C5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#083801]">
            6-Stage Timeline
          </span>
          <h1 className="text-3xl font-extrabold text-[#083801] sm:text-4xl">How MeltCrest works</h1>
          <p className="max-w-2xl text-base text-[#083801]/80">
            Every order moves through six clear stages—giving both the scrap-generating industry and
            the recycler full visibility.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {TIMELINE.map((item) => (
            <div key={item.stage} data-reveal>
              <Card className="border-l-4 border-l-[#0F6301]">
                <h2 className="text-lg font-bold text-[#083801]">{item.stage}</h2>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl bg-[#F7F9F7] p-4">
                    <p className="text-xs font-bold uppercase text-[#0F6301]">Industry</p>
                    <p className="mt-1 text-sm text-[#083801]/85">{item.industry}</p>
                  </div>
                  <div className="rounded-xl bg-[#F7F9F7] p-4">
                    <p className="text-xs font-bold uppercase text-[#C46933]">Recycler</p>
                    <p className="mt-1 text-sm text-[#083801]/85">{item.recycler}</p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/list-scrap"
            className="rounded-xl bg-[#0F6301] px-6 py-3 text-sm font-semibold text-white hover:bg-[#083801]"
          >
            List scrap
          </Link>
          <Link
            href="/recyclers"
            className="rounded-xl border border-[#083801] bg-white px-6 py-3 text-sm font-semibold text-[#083801] hover:bg-[#D4F7C5]/40"
          >
            For recyclers
          </Link>
        </div>
      </div>
    </GsapPageMotion>
  );
}
