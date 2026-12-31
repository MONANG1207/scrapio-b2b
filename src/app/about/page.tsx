import type { Metadata } from 'next';
import Link from 'next/link';
import { GsapPageMotion } from '../../components/GsapReveal';
import { Card } from '../../components/Reveal';

export const metadata: Metadata = {
  title: 'About us | MeltCrest',
  description: 'Our story, mission, vision, and core values for transparent B2B scrap trading in India.',
};

const VALUES = [
  {
    title: 'Clear pricing first',
    desc: 'Industries should compare offers before committing a load.',
  },
  {
    title: 'Two-end weighing',
    desc: 'Weights are documented at pickup and again at delivery.',
  },
  {
    title: 'Direct accountability',
    desc: 'Verified businesses, traceable transport, and clear documentation.',
  },
];

export default function AboutPage() {
  return (
    <GsapPageMotion>
      <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <div data-hero className="space-y-4">
          <span className="inline-block rounded-full bg-[#D4F7C5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#083801]">
            About Us
          </span>
          <h1 className="text-3xl font-extrabold text-[#083801] sm:text-4xl">
            Making industrial scrap trading direct and clear
          </h1>
          <p className="text-base text-[#083801]/80">
            MeltCrest started with a practical observation: factory scrap often passes through
            multiple intermediaries before reaching a recycler, leaving sellers unsure of real
            market value and buyers struggling for consistent supply.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div data-reveal>
            <Card className="h-full">
              <h2 className="text-xl font-bold text-[#083801]">Mission</h2>
              <p className="mt-2 text-sm text-[#083801]/80">
                Connect scrap-generating industries directly with verified recyclers through
                transparent bidding, scheduled logistics, and recorded weighing.
              </p>
            </Card>
          </div>
          <div data-reveal>
            <Card className="h-full">
              <h2 className="text-xl font-bold text-[#083801]">Vision</h2>
              <p className="mt-2 text-sm text-[#083801]/80">
                Make circular material recovery reliable, auditable, and straightforward for
                every manufacturing cluster in India.
              </p>
            </Card>
          </div>
        </div>

        <div data-reveal className="space-y-4">
          <h2 className="text-2xl font-bold text-[#083801]">Core values</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {VALUES.map((v) => (
              <Card key={v.title}>
                <h3 className="font-bold text-[#0F6301]">{v.title}</h3>
                <p className="mt-2 text-sm text-[#083801]/80">{v.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        <div data-reveal>
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-[#0F6301] px-6 py-3 text-sm font-semibold text-white hover:bg-[#083801]"
          >
            Contact our team
          </Link>
        </div>
      </div>
    </GsapPageMotion>
  );
}
