'use client';

import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/industries', label: 'Industries' },
  { href: '/recyclers', label: 'Recyclers' },
  { href: '/materials', label: 'Materials' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#B8C4C8]/60 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="MeltCrest Home" className="inline-flex shrink-0 items-center gap-2.5">
          <Image
            src="/assets/meltcrest-logo.png"
            alt="MeltCrest"
            width={36}
            height={36}
            priority
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span
            className="text-xl font-extrabold tracking-tight text-[#083801]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            MeltCrest
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#083801]/80 transition-colors hover:text-[#0F6301]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="rounded-lg border border-[#B8C4C8] px-4 py-2 text-sm font-semibold text-[#083801] transition-colors hover:border-[#0F6301] hover:bg-[#D4F7C5]/40"
          >
            Login
          </Link>
          <Link
            href="/list-scrap"
            className="rounded-lg bg-[#0F6301] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#083801]"
          >
            List scrap
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#B8C4C8] text-[#083801] lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[#B8C4C8]/60 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#083801] hover:bg-[#D4F7C5]/40"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-[#B8C4C8]/50 pt-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[#B8C4C8] px-4 py-2.5 text-center text-sm font-semibold text-[#083801]"
              >
                Login
              </Link>
              <Link
                href="/list-scrap"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-[#0F6301] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                List scrap
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
