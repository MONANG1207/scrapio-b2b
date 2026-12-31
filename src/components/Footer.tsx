import Image from 'next/image';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-[#B8C4C8]/60 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <Image
                src="/assets/meltcrest-logo.png"
                alt="MeltCrest"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg object-cover"
              />
              <span
                className="text-lg font-extrabold tracking-tight text-[#083801]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                MeltCrest
              </span>
            </div>
            <p className="text-sm text-[#083801]/75">
              Scrap Smarter. Direct B2B scrap trading for Indian industries and recyclers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#083801]">Platform</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#083801]/75">
              <li>
                <Link href="/how-it-works" className="hover:text-[#0F6301]">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-[#0F6301]">
                  For industries
                </Link>
              </li>
              <li>
                <Link href="/recyclers" className="hover:text-[#0F6301]">
                  For recyclers
                </Link>
              </li>
              <li>
                <Link href="/materials" className="hover:text-[#0F6301]">
                  Materials
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#083801]">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#083801]/75">
              <li>
                <Link href="/about" className="hover:text-[#0F6301]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[#0F6301]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#0F6301]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-[#0F6301]">
                  Terms &amp; Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#083801]">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#083801]/75">
              <li>Email: [EMAIL]</li>
              <li>Phone: [PHONE]</li>
              <li>Address: [CITY, INDIA]</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#B8C4C8]/50 pt-6 text-xs text-[#083801]/70 sm:flex-row sm:items-center">
          <p>© 2026 MeltCrest. All rights reserved.</p>
          <p>B2B Scrap Marketplace · India</p>
        </div>
      </div>
    </footer>
  );
}
