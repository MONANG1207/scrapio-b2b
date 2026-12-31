'use client';

import { useState } from 'react';
import { GsapPageMotion } from '../../components/GsapReveal';

export default function LegalPage() {
  const [tab, setTab] = useState<'terms' | 'privacy'>('terms');

  return (
    <GsapPageMotion>
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        <div data-hero className="space-y-3">
          <span className="inline-block rounded-md bg-[#C46933]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C46933]">
            Pending legal review
          </span>
          <h1 className="text-3xl font-extrabold text-[#083801] sm:text-4xl">
            Terms and Privacy
          </h1>
        </div>

        <div className="inline-flex rounded-xl border border-[#B8C4C8] bg-white p-1" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'terms'}
            onClick={() => setTab('terms')}
            className={`rounded-lg px-5 py-2 text-sm font-semibold ${
              tab === 'terms' ? 'bg-[#0F6301] text-white' : 'text-[#083801]'
            }`}
          >
            Terms of Service
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'privacy'}
            onClick={() => setTab('privacy')}
            className={`rounded-lg px-5 py-2 text-sm font-semibold ${
              tab === 'privacy' ? 'bg-[#0F6301] text-white' : 'text-[#083801]'
            }`}
          >
            Privacy Policy
          </button>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#B8C4C8] bg-white p-6 text-sm text-[#083801]/85 sm:p-8">
          <p className="rounded-xl bg-[#D4F7C5]/60 p-3 font-semibold text-[#083801]">
            Notice: This draft text is marked &ldquo;Pending legal review&rdquo; and is provided
            for structural preview only.
          </p>

          {tab === 'terms' ? (
            <>
              <h2 className="text-lg font-bold text-[#083801]">1. Platform scope (Draft)</h2>
              <p>
                MeltCrest connects scrap-generating industries with verified recyclers for listing,
                bidding, logistics coordination, and two-end weighbridge documentation.
              </p>
              <h2 className="text-lg font-bold text-[#083801]">2. Account &amp; compliance (Draft)</h2>
              <p>
                Businesses must provide accurate GST, authorisation, and bank details. Hazardous or
                unauthorised materials are strictly prohibited.
              </p>
              <h2 className="text-lg font-bold text-[#083801]">3. Weighing &amp; settlement (Draft)</h2>
              <p>
                Discrepancies beyond agreed tolerances are reviewed using pickup and delivery
                weighbridge slips before settlement.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-lg font-bold text-[#083801]">1. Data collected (Draft)</h2>
              <p>
                We collect business contact details, GST/authorisation documents, lot photos, and
                order records needed to operate the B2B marketplace.
              </p>
              <h2 className="text-lg font-bold text-[#083801]">2. Visibility (Draft)</h2>
              <p>
                Exact plant contact details and pickup addresses are shared only with matched
                counterparties and assigned logistics partners.
              </p>
              <h2 className="text-lg font-bold text-[#083801]">3. Contact (Draft)</h2>
              <p>For privacy inquiries, write to [EMAIL].</p>
            </>
          )}
        </div>
      </div>
    </GsapPageMotion>
  );
}
