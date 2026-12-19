"use client";

import CheckoutButton from "@/components/CheckoutButton";
import { WHOP_CHECKOUT } from "@/lib/billing/whop/storefront";

const btnGold =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]";

export default function KitCheckoutCta({
  agentSlug,
  agentName,
  className,
  label = "Get the $99 kit",
}: {
  agentSlug?: string;
  agentName?: string;
  className?: string;
  label?: string;
}) {
  return (
    <CheckoutButton
      product="agent_kit"
      agentSlug={agentSlug}
      fallbackHref={WHOP_CHECKOUT.agentKit}
      className={className ?? btnGold}
      ariaLabel={agentName ? `Get the $99 ${agentName} kit` : "Get the $99 kit"}
    >
      {label}
    </CheckoutButton>
  );
}
