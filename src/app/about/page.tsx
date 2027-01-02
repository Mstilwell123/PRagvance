import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { PRICING } from "@/lib/pricing";
import { BRAND_OG, SITE } from "@/lib/site";

const PATH = "/about";
const CANONICAL = `${SITE.url}${PATH}`;
const TITLE = "About Pragvance";
const DESCRIPTION =
  "PRAGVANCE LLC is an Oregon company founded and run by Mark Stilwell. We help small businesses build AI agent teams with Grok Bot.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: true, follow: true },
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [BRAND_OG],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Pragvance`,
    description: DESCRIPTION,
    images: [BRAND_OG.url],
  },
};

const kicker = "text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]";
const heading = "text-2xl font-semibold leading-snug text-[color:var(--text)] md:text-3xl";
const body = "mt-3 max-w-3xl text-base leading-relaxed text-[color:var(--text-muted)] md:text-lg";
const cardLink =
  "panel flex min-h-11 flex-col p-3 transition hover:border-[color:var(--gold)]";

const OFFERS = [
  {
    name: "AI Workforce",
    href: "/aiworkforce",
    detail: `Weekly live training to build a Grok Bot agent team, from ${PRICING.aiWorkforce.amount}/month.`,
    cta: "See AI Workforce",
  },
  {
    name: "Done-for-You",
    href: "/done-for-you",
    detail: `${PRICING.doneForYou.setup} setup, plus ${PRICING.doneForYou.support}/month for support. We map your processes and set up a team of up to five agents.`,
    cta: "See Done-for-You",
  },
  {
    name: "Agents a la Carte",
    href: "/agents-a-la-carte",
    detail: "One-time Grok Bot agent kits you install on your own account.",
    cta: "See Agents a la Carte",
  },
  {
    name: "AI Audit",
    href: "/ai-audit",
    detail:
      "A free check of whether ChatGPT, Google AI Overviews, and Perplexity name the business, plus a foundation check.",
    cta: "See AI Audit",
  },
] as const;

function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function AboutPage() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    legalName: SITE.legal,
    url: SITE.url,
    email: SITE.email,
    founder: { "@type": "Person", name: "Mark Stilwell" },
    address: {
      "@type": "PostalAddress",
      addressRegion: "OR",
      addressCountry: "US",
    },
  };

  const aboutPage = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
    about: {
      "@type": "Organization",
      name: SITE.name,
      legalName: SITE.legal,
      url: SITE.url,
    },
    mainEntity: {
      "@type": "Organization",
      name: SITE.name,
      legalName: SITE.legal,
      url: SITE.url,
      email: SITE.email,
    },
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: PATH },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(aboutPage) }} />

      <section className="section-pad mx-auto max-w-3xl pt-8 pb-6 md:pt-12 md:pb-8" aria-labelledby="about-heading">
        <p className={kicker}>Company</p>
        <h1
          id="about-heading"
          className="mt-2 text-3xl font-semibold leading-tight text-[color:var(--text)] [hyphens:none] [overflow-wrap:normal] [word-break:normal] md:text-5xl"
        >
          About Pragvance
        </h1>
        <p className={body}>
          {SITE.legal} is an Oregon-based company, founded and run by Mark Stilwell. Pragvance helps
          small businesses across the United States build teams of AI agents with Grok Bot.
        </p>
        <p className="mt-2 text-base text-[color:var(--text-muted)]">{SITE.tagline}</p>
        <p className="mt-2 text-base text-[color:var(--text-muted)]">
          Contact:{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex min-h-11 items-center font-semibold text-[color:var(--gold-bright)] hover:underline"
          >
            {SITE.email}
          </a>
        </p>
      </section>

      <section
        className="section-pad mx-auto max-w-3xl pb-8 md:pb-10"
        aria-labelledby="about-offers-heading"
      >
        <h2 id="about-offers-heading" className={heading}>
          What Pragvance offers
        </h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {OFFERS.map((offer) => (
            <li key={offer.href}>
              <Link href={offer.href} className={cardLink}>
                <h3 className="text-lg font-semibold text-[color:var(--text)]">{offer.name}</h3>
                <p className="mt-1 text-base leading-snug text-[color:var(--text-muted)]">{offer.detail}</p>
                <span className="mt-1 inline-flex min-h-11 items-center font-semibold text-[color:var(--gold-bright)]">
                  {offer.cta}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-pad mx-auto max-w-3xl pb-12 md:pb-16" aria-labelledby="about-contact-heading">
        <h2 id="about-contact-heading" className={heading}>
          Contact
        </h2>
        <p className={body}>
          Email{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex min-h-11 items-center font-semibold text-[color:var(--gold-bright)] hover:underline"
          >
            {SITE.email}
          </a>
          .
        </p>
        <p className="mt-1 text-base text-[color:var(--text-muted)]">
          {SITE.legal} · {SITE.location}.
        </p>
      </section>
    </>
  );
}
