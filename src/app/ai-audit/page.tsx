import type { Metadata } from "next";
import Link from "next/link";
import CheckoutButton from "@/components/CheckoutButton";
import WebsiteBuilderWave from "@/components/agents/WebsiteBuilderWave";
import AiAuditForm from "@/components/ai-audit/AiAuditForm";
import {
  AI_AUDIT_CANONICAL,
  AI_AUDIT_CHECKS,
  AI_AUDIT_DESCRIPTION,
  AI_AUDIT_FAQ,
  AI_AUDIT_PATH,
  AI_AUDIT_TITLE,
  SAMPLE_COMPETITORS,
  SAMPLE_ENGINES,
  SAMPLE_FIXES,
} from "@/lib/ai-audit";
import { PRICING } from "@/lib/pricing";
import { BRAND_OG, SITE } from "@/lib/site";

const BOOK_HREF = "/contact?interest=done-for-you#contact";

export const metadata: Metadata = {
  title: AI_AUDIT_TITLE,
  description: AI_AUDIT_DESCRIPTION,
  robots: { index: true, follow: true },
  alternates: { canonical: AI_AUDIT_PATH },
  openGraph: {
    title: `${AI_AUDIT_TITLE} | Pragvance`,
    description: AI_AUDIT_DESCRIPTION,
    url: AI_AUDIT_PATH,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [BRAND_OG],
  },
  twitter: {
    card: "summary_large_image",
    title: `${AI_AUDIT_TITLE} | Pragvance`,
    description: AI_AUDIT_DESCRIPTION,
    images: [BRAND_OG.url],
  },
};

function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function AiAuditPage() {
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: AI_AUDIT_TITLE,
    description: AI_AUDIT_DESCRIPTION,
    url: AI_AUDIT_CANONICAL,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
  };
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: AI_AUDIT_TITLE,
    serviceType: "AI visibility audit",
    description: AI_AUDIT_DESCRIPTION,
    url: AI_AUDIT_CANONICAL,
    provider: {
      "@type": "Organization",
      name: SITE.name,
      legalName: SITE.legal,
      url: SITE.url,
      email: SITE.email,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: AI_AUDIT_CANONICAL,
      description: "Free AI Visibility and Foundation Audit. The report is prepared and sent by email.",
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AI_AUDIT_FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(service) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqLd) }} />

      <article className="wb-page ai-audit-page">
        <div className="wb-shell">
          <header className="wb-hero ai-audit-hero">
            <p className="wb-label">Free audit</p>
            <h1 className="wb-title ai-audit-title">{AI_AUDIT_TITLE}</h1>
            <p className="wb-summary">
              See whether ChatGPT, Google AI Overviews, and Perplexity name your business for its main
              service. The foundation check covers Google Business Profile, reviews, listings, and service
              pages. We run the checks several times and report a range, with the top 3 fixes.
            </p>
            <div className="ai-audit-hero-form">
              <AiAuditForm />
            </div>
            <p className="fine-print wb-terms">
              AEO fine print: this audit looks at answer-engine visibility and the local foundation those
              answers use. It does not guarantee rankings.
            </p>
            <WebsiteBuilderWave />
          </header>

          <section id="audit-dashboard" className="ai-audit-section" aria-labelledby="audit-dashboard-heading">
            <p className="wb-label">Sample</p>
            <h2 id="audit-dashboard-heading" className="ai-audit-h2">
              Your audit dashboard
            </h2>
            <p className="ai-audit-lead">
              Sample preview only. Placeholders stand in for a real report. No client data and no live
              results.
            </p>
            <div className="ai-audit-dash">
              <article className="wb-card">
                <div className="wb-card-top" aria-hidden="true">
                  <span>01</span>
                </div>
                <h3>Competition</h3>
                <p>
                  Which names AI answers give for the buyer&apos;s service and city, next to the business.
                </p>
                <ul>
                  {SAMPLE_COMPETITORS.map((name) => (
                    <li key={name}>
                      <strong>{name}:</strong> Sample placeholder for this service and city
                    </li>
                  ))}
                </ul>
              </article>
              <article className="wb-card">
                <div className="wb-card-top" aria-hidden="true">
                  <span>02</span>
                </div>
                <h3>How the business shows up now</h3>
                <p>A range per engine across repeated runs. Not a single score.</p>
                <ul>
                  {SAMPLE_ENGINES.map((engine) => (
                    <li key={engine.name}>
                      <strong>{engine.name}:</strong> {engine.range}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="wb-card">
                <div className="wb-card-top" aria-hidden="true">
                  <span>03</span>
                </div>
                <h3>Fix plan</h3>
                <p>The top 3 fixes, and what each one changes. These are fixable.</p>
                <ol>
                  {SAMPLE_FIXES.map((fix) => (
                    <li key={fix.title}>
                      <strong>{fix.title}:</strong> {fix.change}
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </section>

          <section id="what-it-checks" className="ai-audit-section" aria-labelledby="what-it-checks-heading">
            <p className="wb-label">What we look at</p>
            <h2 id="what-it-checks-heading" className="ai-audit-h2">
              What the audit checks
            </h2>
            <div className="wb-features">
              {AI_AUDIT_CHECKS.map((item, index) => (
                <article key={item.title} className="wb-card">
                  <div className="wb-card-top" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <aside className="wb-card ai-audit-sample-report" aria-labelledby="sample-report-heading">
              <p className="wb-label">Sample</p>
              <h3 id="sample-report-heading">Sample report</h3>
              <p>
                Illustrative only. Not a live result and not a client report. Each engine is shown as a
                range across runs, then the top 3 fixes.
              </p>
              <ul>
                <li>
                  <strong>ChatGPT:</strong> range across runs for the main service and city
                </li>
                <li>
                  <strong>Google AI Overviews:</strong> range across runs for the main service and city
                </li>
                <li>
                  <strong>Perplexity:</strong> range across runs for the main service and city
                </li>
                <li>
                  <strong>Foundation:</strong> Google Business Profile, reviews, listings, and service pages
                </li>
                <li>
                  <strong>Top 3 fixes:</strong> listed with what each fix changes
                </li>
              </ul>
            </aside>
          </section>

          <section id="ai-audit-paid" className="ai-audit-section" aria-labelledby="ai-audit-paid-heading">
            <p className="wb-label">Next step</p>
            <h2 id="ai-audit-paid-heading" className="ai-audit-h2">
              AI Audit membership
            </h2>
            <p className="ai-audit-lead">
              After the free audit, AI Audit tracks those AI answers over time and drafts the fixes for you
              to review.
            </p>
            <button type="button" className="ai-audit-soon" disabled>
              Get AI Audit on Whop — Coming soon
            </button>
            <p className="fine-print">Paid AI Audit checkout is not open yet. No price is listed here.</p>
          </section>

          <section id="done-for-you" className="ai-audit-section" aria-labelledby="done-for-you-heading">
            <p className="wb-label">Done-for-You</p>
            <h2 id="done-for-you-heading" className="ai-audit-h2">
              Done-for-You Complete Setup
            </h2>
            <p className="ai-audit-lead">
              If you want the agent team set up for you, the existing Done-for-You offer is{" "}
              {PRICING.doneForYou.setup} ({PRICING.doneForYou.setupBasis}) plus {PRICING.doneForYou.support}
              {PRICING.doneForYou.supportBasis}.
            </p>
            <div className="ai-audit-actions">
              <CheckoutButton
                product="done_for_you_setup"
                className="ai-audit-submit"
                ariaLabel="Pay 2 × $2,499 for Done-for-You Complete Setup"
              >
                Pay 2 × $2,499
              </CheckoutButton>
              <Link href="/done-for-you" className="ai-audit-ghost">
                See Done-for-You
              </Link>
              <Link href={BOOK_HREF} className="ai-audit-ghost">
                Book your setup call
              </Link>
            </div>
          </section>

          <section id="faq" className="ai-audit-section" aria-labelledby="faq-heading">
            <p className="wb-label">Questions</p>
            <h2 id="faq-heading" className="ai-audit-h2">
              FAQ
            </h2>
            <div className="ai-audit-faq">
              {AI_AUDIT_FAQ.map((item) => (
                <details key={item.q} className="wb-card">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
