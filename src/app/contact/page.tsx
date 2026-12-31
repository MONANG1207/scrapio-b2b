'use client';

import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { GsapPageMotion } from '../../components/GsapReveal';
import { Card } from '../../components/Reveal';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Enter a short message (at least 10 characters).');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <GsapPageMotion>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div data-hero className="space-y-3">
          <span className="inline-block rounded-full bg-[#D4F7C5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#083801]">
            Contact
          </span>
          <h1 className="text-3xl font-extrabold text-[#083801] sm:text-4xl">Talk to MeltCrest</h1>
          <p className="max-w-xl text-sm text-[#083801]/80 sm:text-base">
            Questions about onboarding, lot verification, or bulk scrap logistics? Send us a note.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <Card className="p-6 sm:p-8">
            {sent ? (
              <div className="space-y-3 py-6 text-center">
                <CheckCircle2 className="mx-auto text-[#0F6301]" size={36} />
                <h2 className="text-xl font-bold text-[#083801]">Message recorded (Demo)</h2>
                <p className="text-sm text-[#083801]/75">
                  Thank you, {name}. In production this sends to [EMAIL].
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="mt-2 rounded-xl border border-[#B8C4C8] px-4 py-2 text-xs font-semibold text-[#083801]"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <label className="block text-sm font-medium text-[#083801]">
                  Full Name
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#B8C4C8] bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
                  />
                </label>

                <label className="block text-sm font-medium text-[#083801]">
                  Company (optional)
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#B8C4C8] bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
                  />
                </label>

                <label className="block text-sm font-medium text-[#083801]">
                  Email
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.in"
                    className="mt-1.5 w-full rounded-xl border border-[#B8C4C8] bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
                  />
                </label>

                <label className="block text-sm font-medium text-[#083801]">
                  Message
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#B8C4C8] bg-[#F7F9F7] px-3.5 py-2.5 text-sm"
                  />
                </label>

                {error ? <p className="text-sm font-medium text-[#C46933]">{error}</p> : null}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#0F6301] px-6 py-3 text-sm font-semibold text-white hover:bg-[#083801]"
                >
                  Send message
                </button>
              </form>
            )}
          </Card>

          <div className="space-y-4">
            <Card>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 text-[#0F6301]" size={20} />
                <div>
                  <h2 className="font-bold text-[#083801]">Email</h2>
                  <p className="text-sm text-[#083801]/75">[EMAIL]</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 text-[#0F6301]" size={20} />
                <div>
                  <h2 className="font-bold text-[#083801]">Phone</h2>
                  <p className="text-sm text-[#083801]/75">[PHONE]</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-[#0F6301]" size={20} />
                <div>
                  <h2 className="font-bold text-[#083801]">Office</h2>
                  <p className="text-sm text-[#083801]/75">[OFFICE ADDRESS, CITY, INDIA]</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </GsapPageMotion>
  );
}
