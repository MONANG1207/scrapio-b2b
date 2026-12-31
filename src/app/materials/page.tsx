'use client';

import { Search } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { GsapPageMotion } from '../../components/GsapReveal';
import { Card } from '../../components/Reveal';

const MATERIALS_CATALOG = [
  {
    name: 'Copper',
    group: 'Non-Ferrous',
    examples: 'Armature coils, bare bright wire, busbars, stripped cables',
    note: 'Should be segregated from insulated PVC sheathing or clearly declared as mixed.',
  },
  {
    name: 'Aluminium',
    group: 'Non-Ferrous',
    examples: '6063 extrusions, sheet offcuts, die-castings, turnings',
    note: 'Keep free of heavy iron attachments and excess coolant oil.',
  },
  {
    name: 'Steel',
    group: 'Ferrous',
    examples: 'HMS 1 & 2, MS plate offcuts, CNC turnings, structural beams',
    note: 'Specify whether material is dry, oily, or baled.',
  },
  {
    name: 'Brass',
    group: 'Non-Ferrous',
    examples: 'Brass turnings, honey brass, industrial valves, fittings',
    note: 'Separate from stainless steel or bronze components where possible.',
  },
  {
    name: 'Iron',
    group: 'Ferrous',
    examples: 'Cast iron blocks, foundry borings, heavy machinery castings',
    note: 'Confirm if crane or forklift loading is available at pickup.',
  },
  {
    name: 'Plastic',
    group: 'Polymers',
    examples: 'HDPE drums, PP injection runners, LDPE stretch film bales',
    note: 'Must be dry, uncontaminated by hazardous chemicals, and sorted by polymer.',
  },
  {
    name: 'E-waste',
    group: 'Electronics',
    examples: 'Server racks, office laptops, PCB assemblies, UPS units',
    note: 'Handled strictly through authorised e-waste recyclers with proper manifests.',
  },
];

export default function MaterialsPage() {
  const [query, setQuery] = useState('');

  const filtered = MATERIALS_CATALOG.filter((m) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.group.toLowerCase().includes(q) ||
      m.examples.toLowerCase().includes(q)
    );
  });

  return (
    <GsapPageMotion>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <div data-hero className="space-y-3">
          <span className="inline-block rounded-full bg-[#D4F7C5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#083801]">
            Materials Accepted
          </span>
          <h1 className="text-3xl font-extrabold text-[#083801] sm:text-4xl">
            Industrial scrap grades
          </h1>
          <p className="max-w-2xl text-sm text-[#083801]/80 sm:text-base">
            Search accepted material categories and review short preparation notes before listing.
          </p>
        </div>

        <div data-hero className="relative max-w-md">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#083801]/50"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search copper, steel, e-waste..."
            aria-label="Search materials"
            className="w-full rounded-xl border border-[#B8C4C8] bg-white py-3 pl-10 pr-4 text-sm focus:border-[#0F6301] focus:outline-none"
          />
        </div>

        {filtered.length === 0 ? (
          <Card>
            <p className="text-sm text-[#083801]/75">No materials match your search.</p>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((m) => (
              <Card key={m.name} className="flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C46933]">
                    {m.group}
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-[#083801]">{m.name}</h2>
                  <p className="mt-2 text-sm text-[#083801]/80">
                    <strong>Common forms:</strong> {m.examples}
                  </p>
                  <p className="mt-2 rounded-xl bg-[#F7F9F7] p-3 text-xs text-[#083801]/75">
                    <strong>Acceptance note:</strong> {m.note}
                  </p>
                </div>
                <Link
                  href="/list-scrap"
                  className="mt-4 inline-flex text-sm font-semibold text-[#0F6301] underline underline-offset-4"
                >
                  List {m.name.toLowerCase()} lot →
                </Link>
              </Card>
            ))}
          </div>
        )}
      </div>
    </GsapPageMotion>
  );
}
