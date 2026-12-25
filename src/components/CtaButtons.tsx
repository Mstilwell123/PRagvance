import Link from "next/link";
import { SITE } from "@/lib/site";

type Props = {
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  className?: string;
  stack?: boolean;
};

export default function CtaButtons({
  primaryLabel = `Join AI Workforce — ${SITE.swarmPrice}`,
  secondaryHref = "/pricing",
  secondaryLabel = "See pricing",
  className = "",
  stack = false,
}: Props) {
  return (
    <div
      className={`flex ${stack ? "flex-col" : "flex-col sm:flex-row"} flex-wrap gap-3 ${className}`}
    >
      <a
        href={SITE.workforceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-base font-semibold text-black transition hover:bg-[color:var(--gold-bright)]"
      >
        {primaryLabel}
      </a>
      <Link
        href={secondaryHref}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] px-6 py-3 text-center text-base font-semibold text-[color:var(--text)] transition hover:border-[color:var(--gold)] hover:text-[color:var(--gold-bright)]"
      >
        {secondaryLabel}
      </Link>
    </div>
  );
}
