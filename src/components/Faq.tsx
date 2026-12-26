import { FAQ } from "@/lib/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function Faq({ title = "FAQ" }: { title?: string }) {
  return (
    <section aria-labelledby="faq-heading" className="section-pad mx-auto max-w-6xl py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <h2 id="faq-heading" className="text-[1.75rem] font-semibold text-[color:var(--home-ink)] md:text-[2.15rem]">
        {title}
      </h2>
      <div className="mt-8 space-y-3">
        {FAQ.map((item) => (
          <details
            key={item.q}
            className="home-card group px-5 py-2"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center font-medium text-[color:var(--home-ink)] marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex w-full items-start justify-between gap-4 py-2">
                <span>{item.q}</span>
                <span className="text-[color:var(--home-gold)] transition group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-1 pb-3 text-base leading-relaxed text-[color:var(--home-muted)]">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
