import { ArrowRight, CheckCircle2, Factory, Recycle, Scale } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, Reveal } from '../components/Reveal';

const STEPS = [
  {
    num: '01',
    title: 'List your industrial lot',
    desc: 'Upload photos, material grade, approximate weight, and pickup location in minutes.',
  },
  {
    num: '02',
    title: 'Compare verified offers',
    desc: 'Verified recyclers submit per-kg offers. Review terms and choose the best bid.',
  },
  {
    num: '03',
    title: 'Weigh, pick up & settle',
    desc: 'Scheduled pickup, weighbridge verification at both ends, and transparent settlement.',
  },
];

const MATERIALS = [
  { name: 'Copper', note: 'Coils, cables & busbars' },
  { name: 'Aluminium', note: 'Extrusions, sheets & castings' },
  { name: 'Steel', note: 'HMS, turnings & press offcuts' },
  { name: 'Brass', note: 'Turnings, valves & fittings' },
  { name: 'Iron', note: 'Castings, borings & beams' },
  { name: 'Plastic', note: 'HDPE, PP & industrial bales' },
  { name: 'E-waste', note: 'IT assets, PCBs & panels' },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero */}
      <section
        className="relative overflow-hidden border-b border-[#B8C4C8]/50 bg-[#F7F9F7]"
        style={{
          backgroundImage: 'url(/assets/scrapio-bg.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-[#D4F7C5] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#083801]">
              B2B Industrial Scrap Platform · India
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#083801] sm:text-5xl lg:text-6xl">
              Scrap Smarter
            </h1>
            <p className="max-w-xl text-base text-[#083801]/80 sm:text-lg">
              Direct B2B trading between scrap-generating industries and verified recyclers—with
              transparent offers, scheduled pickups, and two-end weighing.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/list-scrap"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F6301] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#083801]"
              >
                <span>I have scrap</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/recyclers"
                className="inline-flex items-center gap-2 rounded-xl border border-[#083801] bg-white px-6 py-3.5 text-sm font-semibold text-[#083801] transition-colors hover:bg-[#D4F7C5]/50"
              >
                <span>I buy scrap</span>
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#B8C4C8] bg-white p-2">
            <Image
              src="/assets/hero-poster.jpg"
              alt="Industrial scrap sorting and B2B logistics"
              width={640}
              height={420}
              priority
              className="aspect-[16/10] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Animated Industry -> Recycler Flow & 3-Step Process */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C46933]">
                How SCRAPIO Works
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#083801] sm:text-3xl">
                From factory floor to recycler in 3 steps
              </h2>
            </div>
            <Link
              href="/how-it-works"
              className="text-sm font-semibold text-[#0F6301] underline underline-offset-4 hover:text-[#083801]"
            >
              See full 6-stage timeline →
            </Link>
          </div>

          {/* Animated arrow flow from Industry to Recycler */}
          <div className="mt-8 rounded-2xl border border-[#B8C4C8]/70 bg-white p-6">
            <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
              <div className="flex items-center gap-3 rounded-xl bg-[#F7F9F7] p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D4F7C5] text-[#083801]">
                  <Factory size={22} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase text-[#C46933]">Source</p>
                  <p className="font-bold text-[#083801]">Scrap-Generating Industry</p>
                </div>
              </div>

              <div className="flex items-center justify-center px-2" aria-hidden="true">
                <svg width="140" height="28" viewBox="0 0 140 28" className="hidden md:block">
                  <line
                    x1="6"
                    y1="14"
                    x2="122"
                    y2="14"
                    stroke="#0F6301"
                    strokeWidth="2.5"
                    className="flow-dash"
                  />
                  <polygon points="122,8 134,14 122,20" fill="#0F6301" />
                </svg>
                <ArrowRight className="text-[#0F6301] md:hidden" size={22} />
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-[#F7F9F7] p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D4F7C5] text-[#083801]">
                  <Recycle size={22} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase text-[#0F6301]">Destination</p>
                  <p className="font-bold text-[#083801]">Verified Recycler</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <Card key={s.num}>
                <span className="inline-block rounded-md bg-[#D4F7C5] px-2.5 py-1 text-xs font-bold text-[#083801]">
                  Step {s.num}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#083801]">{s.title}</h3>
                <p className="mt-2 text-sm text-[#083801]/75">{s.desc}</p>
              </Card>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 3. Material Categories */}
      <Reveal>
        <section className="border-y border-[#B8C4C8]/50 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C46933]">
                  Material Categories
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#083801] sm:text-3xl">
                  Industrial grades traded on SCRAPIO
                </h2>
              </div>
              <Link
                href="/materials"
                className="text-sm font-semibold text-[#0F6301] underline underline-offset-4"
              >
                Explore all materials →
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MATERIALS.map((m) => (
                <Link
                  key={m.name}
                  href="/materials"
                  className="rounded-2xl border border-[#B8C4C8]/70 bg-[#F7F9F7] p-5 transition-all hover:-translate-y-0.5 hover:border-[#0F6301]"
                >
                  <h3 className="font-bold text-[#083801]">{m.name}</h3>
                  <p className="mt-1 text-sm text-[#083801]/75">{m.note}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 4. Benefits for Both Users */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="p-8">
              <span className="inline-block rounded-md bg-[#D4F7C5] px-3 py-1 text-xs font-bold text-[#083801]">
                For Industries
              </span>
              <h2 className="mt-4 text-2xl font-bold text-[#083801]">
                Better price discovery without middlemen
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#083801]/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#0F6301]" size={18} />
                  <span>Compare per-kg offers from multiple verified recyclers.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#0F6301]" size={18} />
                  <span>Scheduled factory pickups with documented weighbridge slips.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#0F6301]" size={18} />
                  <span>Clear audit trail for compliance and GST invoicing.</span>
                </li>
              </ul>
              <Link
                href="/industries"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F6301] underline underline-offset-4"
              >
                <span>Explore industry workflow</span>
                <ArrowRight size={15} />
              </Link>
            </Card>

            <Card className="p-8">
              <span className="inline-block rounded-md bg-[#C46933]/15 px-3 py-1 text-xs font-bold text-[#C46933]">
                For Recyclers
              </span>
              <h2 className="mt-4 text-2xl font-bold text-[#083801]">
                Direct, consistent raw material supply
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#083801]/80">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#C46933]" size={18} />
                  <span>Browse verified industrial lots filtered by grade and location.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#C46933]" size={18} />
                  <span>Submit transparent per-kg bids with clear pickup windows.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#C46933]" size={18} />
                  <span>Verify weight and material quality before final settlement.</span>
                </li>
              </ul>
              <Link
                href="/recyclers"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F6301] underline underline-offset-4"
              >
                <span>Explore recycler workflow</span>
                <ArrowRight size={15} />
              </Link>
            </Card>
          </div>
        </section>
      </Reveal>

      {/* 5. App Preview */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#B8C4C8] bg-white p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-4">
                <span className="inline-block rounded-md bg-[#D4F7C5] px-3 py-1 text-xs font-bold text-[#083801]">
                  Platform Preview (Sample)
                </span>
                <h2 className="text-2xl font-bold text-[#083801] sm:text-3xl">
                  One clear workspace for lots, bids, and weighbridge slips
                </h2>
                <p className="text-sm text-[#083801]/75 sm:text-base">
                  Track every order from listing to final weight confirmation with clear status
                  updates for both plants and yards.
                </p>
              </div>

              <div className="rounded-2xl border border-[#B8C4C8]/80 bg-[#F7F9F7] p-5">
                <div className="flex items-center justify-between border-b border-[#B8C4C8]/60 pb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase text-[#083801]/60">
                      Sample Lot #LOT-204
                    </p>
                    <p className="font-bold text-[#083801]">Mild Steel Cut Pieces · 4,200 kg</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D4F7C5] px-3 py-1 text-xs font-semibold text-[#083801]">
                    <Scale size={13} />
                    <span>3 Offers</span>
                  </span>
                </div>

                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between rounded-xl border border-[#0F6301] bg-white p-3">
                    <span className="font-semibold text-[#083801]">[Recycler A · City]</span>
                    <span className="font-bold tabular-nums text-[#0F6301]">₹31.20 / kg</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#B8C4C8]/70 bg-white p-3">
                    <span className="font-medium text-[#083801]/80">[Recycler B · City]</span>
                    <span className="font-semibold tabular-nums text-[#083801]">₹30.50 / kg</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 6. Final CTA */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#083801] p-8 text-white sm:flex-row sm:items-center sm:p-12">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold sm:text-3xl">Ready to Scrap Smarter?</h2>
              <p className="text-sm text-[#D4F7C5] sm:text-base">
                List your first industrial lot or get in touch with our onboarding team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/list-scrap"
                className="rounded-xl bg-[#D4F7C5] px-6 py-3 text-sm font-bold text-[#083801] transition-colors hover:bg-white"
              >
                List scrap
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Contact us
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
