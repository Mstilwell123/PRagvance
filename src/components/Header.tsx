"use client";

import Link from "next/link";
import { useState } from "react";
import { AI_SPIN_UP_PRICING_URL, HEADER_NAV } from "@/lib/site";

const textLink =
  "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-1 py-2 text-sm text-[color:var(--text-muted)] transition hover:text-[color:var(--electric-bright)]";

function NavLabel({ label }: { label: string }) {
  if (label !== "AI Spin Up") return label;
  return (
    <>
      <picture>
        <source srcSet="/logos/aispinup-mark.png" media="(prefers-reduced-motion: reduce)" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/aispinup-mark.webp"
          alt=""
          width={24}
          height={22}
          className="h-[22px] w-auto shrink-0"
          style={{ height: 22, width: "auto" }}
        />
      </picture>
      {label}
    </>
  );
}
const bookButton =
  "whitespace-nowrap rounded-full border border-[color:var(--gold)] px-3 py-2 text-center text-sm font-semibold text-[color:var(--gold)] transition hover:bg-[rgba(208,162,86,0.12)]";
const buyButton =
  "whitespace-nowrap rounded-full bg-[color:var(--gold)] px-3 py-2 text-center text-sm font-semibold text-black transition hover:bg-[color:var(--gold-bright)] electric-ring";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--line)] bg-[color:rgba(0,0,0,0.82)] backdrop-blur-md">
      <div className="mx-auto flex items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Pragvance home">
          <span className="text-sm font-semibold tracking-[0.12em] text-[color:var(--text)] md:text-base">
            PRAGVANCE<span className="text-[color:var(--gold)]">.AI</span>
          </span>
        </Link>

        <nav
          className="hidden min-w-0 flex-1 flex-nowrap items-center justify-end gap-x-0.5 xl:flex"
          aria-label="Primary"
        >
          {HEADER_NAV.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                <NavLabel label={item.label} />
              </a>
            ) : (
              <Link key={item.href} href={item.href} className={textLink}>
                <NavLabel label={item.label} />
              </Link>
            ),
          )}
          <Link href="/contact" className={`ml-1 ${bookButton}`}>
            Book a Free AI Agent Call
          </Link>
          <a href={AI_SPIN_UP_PRICING_URL} target="_blank" rel="noopener" className={buyButton}>
            Buy Now
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-[color:var(--line)] px-3 py-2 text-sm text-[color:var(--text)] xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-[color:var(--line)] bg-[color:var(--bg-space)] xl:hidden"
        >
          <nav className="section-pad flex flex-col gap-1 py-3" aria-label="Mobile">
            {HEADER_NAV.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-[color:var(--text)] hover:bg-[color:var(--bg-panel)] hover:text-[color:var(--electric-bright)]"
                  onClick={() => setOpen(false)}
                >
                  <NavLabel label={item.label} />
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-[color:var(--text)] hover:bg-[color:var(--bg-panel)] hover:text-[color:var(--electric-bright)]"
                  onClick={() => setOpen(false)}
                >
                  <NavLabel label={item.label} />
                </Link>
              ),
            )}
            <Link
              href="/contact"
              className={`mt-2 w-full ${bookButton}`}
              onClick={() => setOpen(false)}
            >
              Book a Free AI Agent Call
            </Link>
            <a
              href={AI_SPIN_UP_PRICING_URL}
              target="_blank"
              rel="noopener"
              className={`w-full ${buyButton}`}
              onClick={() => setOpen(false)}
            >
              Buy Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
