import Link from "next/link";

const btn =
  "flex w-full items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-black hover:bg-[color:var(--gold-bright)]";

export default function KitAccessInvalid({ refunded = false }: { refunded?: boolean }) {
  return (
    <section className="section-pad mx-auto max-w-2xl py-16 md:py-24">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[color:var(--gold-bright)]">Private access</p>
      <h1 className="mt-3 text-3xl font-semibold text-[color:var(--text)] md:text-5xl">
        {refunded ? "This kit order is no longer active" : "This private link is not valid"}
      </h1>
      <div className="panel mt-8 space-y-4 p-6">
        <p className="text-[color:var(--text-muted)]">
          {refunded
            ? "Access to these kits was revoked after a refund or dispute. Contact Pragvance if you think this is a mistake."
            : "We could not find a paid kit order for this link. Use the private access URL from your delivery email."}
        </p>
        <Link href="/contact" className={btn}>
          Contact Pragvance
        </Link>
      </div>
    </section>
  );
}
