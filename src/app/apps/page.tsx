import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { APPS, B2B_APPS, B2C_APPS, type ShowcaseApp } from "@/lib/apps";
import { BRAND_OG, CUSTOM_APP_INTRO_CALL_URL, SITE } from "@/lib/site";
import AttributedCalendlyLink from "@/components/AttributedCalendlyLink";

export const metadata: Metadata = {
  title: "Apps / Saas Portfolio",
  description:
    "Thin portfolio of AI apps & Saas from Pragvance — including MinutesIntel.ai. We turn a locked PRD into a shipped product.",
  alternates: { canonical: "/apps" },
  openGraph: {
    title: "Apps / Saas | Pragvance",
    description: "MinutesIntel.ai and custom AI product builds.",
    url: "/apps",
    images: [BRAND_OG],
  },
};

const appCard =
  "group panel gold-glow flex h-full w-full cursor-pointer flex-col items-center p-3 text-center motion-safe:transition motion-safe:duration-200 hover:border-[color:var(--gold-bright)] hover:bg-[rgba(208,162,86,0.12)] motion-safe:hover:-translate-y-0.5 focus-visible:border-[color:var(--gold-bright)] focus-visible:bg-[rgba(208,162,86,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[color:var(--focus)] motion-safe:focus-visible:-translate-y-0.5";
const logoMotion =
  "motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105";

function accessibleName(app: ShowcaseApp): string | undefined {
  if (!app.hideName) return undefined;
  const tagline = app.description.replace(/\.$/, "");
  return `${app.name}: ${tagline}`;
}

function AppCard({ app }: { app: ShowcaseApp }) {
  const lockup = Boolean(app.still);
  const card = (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={accessibleName(app)}
      className={`${appCard} min-h-[170px] justify-center${lockup ? " min-w-0" : ""}`}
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
      <h3 className={lockup || app.hideName ? "sr-only" : "mt-2 text-sm font-semibold text-[color:var(--gold-bright)]"}>{app.name}</h3>
      <p className="mt-1 text-xs text-[color:var(--text-muted)]">{app.description}</p>
      {app.hideCta ? null : (
        <span className="mt-2 block text-center text-xs text-[color:var(--electric-bright)] hover:underline">
          Start Here
        </span>
      )}
    </a>
  );
  if (!app.checkoutUrl) return card;
  return (
    <div className="flex h-full flex-col gap-2">
      {card}
      <a
        href={app.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-4 py-2 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]"
      >
        {app.checkoutLabel ?? "Subscribe"}
      </a>
    </div>
  );
}

/** Names hidden on the card stay in structured data. */
function HiddenNameJsonLd() {
  const hidden = APPS.filter((app) => app.hideName);
  if (hidden.length === 0) return null;
  const nodes = hidden.map((app) => ({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.description,
    url: app.url,
    image: app.logo ? `${SITE.url}${app.logo}` : undefined,
  }));
  return (
    <>
      {nodes.map((node) => (
        <script key={node.name} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
    </>
  );
}

const cardRow = "grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 lg:grid-cols-4";
const rowTitle = "text-4xl font-bold tracking-tight md:text-5xl";
const rowSubtitle = "mt-1 text-xs text-[color:var(--text-muted)]";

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
      <HiddenNameJsonLd />
      <section className="section-pad mx-auto max-w-7xl py-16 md:py-24">
        <h1 className="text-4xl font-semibold text-[color:var(--text)] md:text-5xl">
          Apps / Saas
        </h1>
        <p className="mt-4 max-w-2xl text-[color:var(--text-muted)]">
          We design and ship AI products for founders, operations teams, and learning and
          development departments. We turn a locked product requirements document into a shipped
          app — for the web or an app store — with an AI Guide in the loop, so founders are never
          blocked waiting on a traditional project manager.
        </p>

        <section id="b2b" className="mt-10 scroll-mt-24" aria-labelledby="b2b-heading">
          <RowLabel
            id="b2b-heading"
            title="B2B"
            subtitle="Business to business"
            titleColor="text-[color:var(--text)]"
            className="mb-3 !px-0 !text-left"
          />
          <div className={cardRow}>
            {B2B_APPS.map((app) => (
              <AppCard key={app.name} app={app} />
            ))}
          </div>
        </section>

        <hr className="my-12 h-[2px] w-full border-0 bg-[rgba(208,162,86,0.6)]" />

        <section id="b2c" className="scroll-mt-24" aria-labelledby="b2c-heading">
          <RowLabel
            id="b2c-heading"
            title="B2C"
            subtitle="Business to consumer"
            titleColor="text-[color:var(--gold-bright)]"
            className="mb-3 !px-0 !text-left"
          />
          <div className={cardRow}>
            {B2C_APPS.map((app) => (
              <AppCard key={app.name} app={app} />
            ))}
          </div>
        </section>

        <div className="mt-4 grid gap-4">
          <article className="panel p-6">
            <h2 className="text-xl font-semibold text-[color:var(--text)]">Custom build</h2>
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">
              Need a product, not only agents? Start a build conversation.
            </p>
            <AttributedCalendlyLink
              href={CUSTOM_APP_INTRO_CALL_URL}
              label="Custom App / Saas"
              className="mt-4 inline-flex whitespace-nowrap rounded-full bg-[color:var(--gold)] px-3 py-2 text-center text-sm font-semibold text-black transition hover:bg-[color:var(--gold-bright)] electric-ring"
            />
          </article>
        </div>
      </section>
    </>
  );
}
