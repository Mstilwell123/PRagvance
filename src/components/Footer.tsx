import Link from "next/link";
import { NAV, PUBLIC_PROFILES, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--line)] bg-[color:var(--bg-void)]">
      <div className="section-pad mx-auto grid max-w-6xl gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 text-lg font-semibold text-[color:var(--gold-bright)]">
            <img
              src="/brand/pragvance-mark.webp"
              alt="Pragvance.ai"
              width={209}
              height={160}
              decoding="async"
              className="h-7 w-auto shrink-0"
              style={{ height: 28, width: "auto" }}
            />
            {SITE.name}
          </p>
          <p className="mt-2 max-w-sm text-sm text-[color:var(--text-muted)]">{SITE.tagline}</p>
          <p className="mt-4 text-sm text-[color:var(--text-muted)]">
            {SITE.legal} · {SITE.location}
          </p>
          <p className="mt-2 text-sm">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex min-h-11 items-center text-[color:var(--electric-bright)] hover:underline"
            >
              {SITE.email}
            </a>
          </p>
          {PUBLIC_PROFILES.length > 0 ? (
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {PUBLIC_PROFILES.map((profile) => (
                <li key={profile.href}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center text-[color:var(--electric-bright)] hover:underline"
                  >
                    {profile.name}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[color:var(--gold)]">
            Explore
          </p>
          <ul className="mt-3 space-y-1 text-sm text-[color:var(--text-muted)]">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 min-w-11 items-center hover:text-[color:var(--electric-bright)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[color:var(--gold)]">
            Offers
          </p>
          <ul className="mt-3 space-y-1 text-sm text-[color:var(--text-muted)]">
            <li>
              <a
                href={SITE.workforceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-[color:var(--electric-bright)]"
              >
                AI Workforce — {SITE.swarmPrice}
              </a>
            </li>
            <li>
              <Link href="/assessment" className="inline-flex min-h-11 items-center hover:text-[color:var(--electric-bright)]">
                AI Assessment
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[color:var(--line)] py-4 text-center text-xs text-[color:var(--text-muted)]">
        © {new Date().getFullYear()} {SITE.legal}. ·{" "}
        <Link href="/privacy" className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-[color:var(--electric-bright)]">Privacy</Link> ·{" "}
        <Link href="/terms" className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-[color:var(--electric-bright)]">Terms</Link>
      </div>
    </footer>
  );
}
