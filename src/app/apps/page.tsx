import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { B2B_APPS, B2C_APPS, type ShowcaseApp } from "@/lib/apps";
import { PRODUCT_PAGES } from "@/lib/pricing";
import StartHereLink from "@/components/StartHereLink";

export const metadata: Metadata = {
  title: "Apps / Saas Portfolio",
  description:
    "Thin portfolio of AI apps & Saas from Pragvance — including MinutesIntel.ai. We turn a locked PRD into a shipped product.",
  alternates: { canonical: "/apps" },
  openGraph: {
    title: "Apps / Saas | Pragvance",
    description: "MinutesIntel.ai and custom AI product builds.",
    url: "/apps",
    images: [{ url: "/logo-lockup.png", alt: "Pragvance" }],
  },
};

const appCard =
  "group panel gold-glow flex h-full w-full cursor-pointer flex-col items-center p-3 text-center motion-safe:transition motion-safe:duration-200 hover:border-[color:var(--gold-bright)] hover:bg-[rgba(208,162,86,0.12)] motion-safe:hover:-translate-y-0.5 focus-visible:border-[color:var(--gold-bright)] focus-visible:bg-[rgba(208,162,86,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--focus)] motion-safe:focus-visible:-translate-y-0.5";
const logoMotion =
  "motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105";

function AppCard({
  app,
  featured = false,
  compact = false,
}: {
  app: ShowcaseApp;
  featured?: boolean;
  compact?: boolean;
}) {
  const lockup = Boolean(app.still);
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${featured ? `${appCard} ${featuredCard}` : appCard} justify-center${lockup ? " min-w-0" : ""}${compact ? " min-h-[170px]" : ""}`}
    >
      {lockup && app.logo ? (
        <picture className="block w-full min-w-0 max-w-[240px]">
          <source srcSet={app.still} media="(prefers-reduced-motion: reduce)" />
          <img
            src={app.logo}
            alt="AI Spin Up by Pragvance"
            width={507}
            height={335}
            loading="lazy"
            decoding="async"
            className={`mx-auto h-auto w-auto max-h-[5.25rem] max-w-[min(100%,240px)] rounded-xl object-contain ${logoMotion}`}
          />
        </picture>
      ) : app.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={app.logo}
          alt={app.name}
          width={56}
          height={56}
          className={`h-14 w-14 rounded-xl object-contain ${logoMotion}`}
        />
      ) : (
        <span
          role="img"
          aria-label={app.name}
          className={`flex h-14 w-14 items-center justify-center rounded-xl border border-[color:var(--line)] bg-[color:var(--bg-elevated)] text-2xl font-semibold text-[color:var(--gold-bright)] ${logoMotion}`}
        >
          {app.name.charAt(0)}
        </span>
      )}
      {app.tag ? (
        <span className="mt-2 rounded-full border border-[color:var(--line)] px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[color:var(--gold-bright)]">
          {app.tag}
        </span>
      ) : null}
      <h3 className={lockup ? "sr-only" : "mt-2 text-sm font-semibold text-[color:var(--gold-bright)]"}>{app.name}</h3>
      <p className="mt-1 text-xs text-[color:var(--text-muted)]">{app.description}</p>
      <span className="mt-2 block text-center text-xs text-[color:var(--electric-bright)] hover:underline">
        Start Here
      </span>
    </a>
  );
}

const rowGrid = "grid grid-cols-1 items-center gap-3 md:grid-cols-2 lg:grid-cols-4";
const compactGrid = "mt-3 grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 lg:grid-cols-4";
const rowTitle = "text-4xl font-bold tracking-tight md:text-5xl";
const rowSubtitle = "mt-1 text-xs text-[color:var(--text-muted)]";
const featuredCard =
  "lg:col-span-3 !border-2 !border-[color:var(--gold)] !bg-[rgba(208,162,86,0.12)] !shadow-[0_0_0_1px_var(--gold),0_10px_40px_rgba(208,162,86,0.28)]";

function RowLabel({
  id,
  title,
  subtitle,
  titleColor,
  className = "",
}: {
  id: string;
  title: string;
  subtitle: string;
  titleColor: string;
  className?: string;
}) {
  return (
    <div className={`px-2 text-center ${className}`}>
      <h2 id={id} className={`${rowTitle} ${titleColor}`}>
        {title}
      </h2>
      <p className={rowSubtitle}>{subtitle}</p>
    </div>
  );
}

export default function AppsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Apps / Saas", path: "/apps" },
        ]}
      />
      <section className="section-pad mx-auto max-w-7xl py-16 md:py-24">
        <h1 className="text-4xl font-semibold text-[color:var(--text)] md:text-5xl">
          Apps / Saas
        </h1>
        <p className="mt-4 max-w-2xl text-[color:var(--text-muted)]">
          We design + ship AI products for founders, ops, and L&D. We turn a locked PRD into a
          shipped app — web or store — with an AI Guide in the loop so founders aren’t blocked
          waiting on a traditional PM.
        </p>

        <section id="b2b" className="mt-10 scroll-mt-24" aria-labelledby="b2b-heading">
          <div className={rowGrid}>
            <RowLabel
              id="b2b-heading"
              title="B2B"
              subtitle="Business to business"
              titleColor="text-[color:var(--text)]"
            />
            {B2B_APPS.map((app) => (
              <AppCard key={app.name} app={app} />
            ))}
          </div>
        </section>

        <hr className="my-12 h-[2px] w-full border-0 bg-[rgba(208,162,86,0.6)]" />

        <section id="b2c" className="scroll-mt-24" aria-labelledby="b2c-heading">
          <div className={rowGrid}>
            <RowLabel
              id="b2c-heading"
              title="B2C"
              subtitle="Business to consumer"
              titleColor="text-[color:var(--gold-bright)]"
            />
            <AppCard app={B2C_APPS[0]} featured />
          </div>
          <div className={compactGrid}>
            {B2C_APPS.slice(1).map((app) => (
              <AppCard key={app.name} app={app} compact />
            ))}
          </div>
        </section>

        <div className="mt-4 grid gap-4">
          <article className="panel p-6">
            <h2 className="text-xl font-semibold text-[color:var(--text)]">Custom build</h2>
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">
              Need a product, not only agents? Start a build conversation.
            </p>
            <Link
              href="/contact?interest=custom#contact"
              className="mt-4 inline-block text-sm text-[color:var(--electric-bright)] hover:underline"
            >
              Talk about your next app →
            </Link>
            <StartHereLink href={PRODUCT_PAGES.customApp} label="Custom App / Saas" className="mt-3 block text-left" />
          </article>
        </div>
      </section>
    </>
  );
}
