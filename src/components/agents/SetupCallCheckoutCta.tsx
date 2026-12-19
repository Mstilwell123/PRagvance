"use client";

import CheckoutButton from "@/components/CheckoutButton";
import { WHOP_CHECKOUT } from "@/lib/billing/whop/storefront";

const btnGold =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] transition hover:bg-[color:var(--gold-bright)]";

export default function SetupCallCheckoutCta({
  agentSlug,
  agentName,
  className,
}: {
  agentSlug?: string;
  agentName?: string;
  className?: string;
}) {
  return (
    <CheckoutButton
      product="agent_setup_call"
      agentSlug={agentSlug}
      fallbackHref={WHOP_CHECKOUT.agentSetupCall}
      className={className ?? btnGold}
      ariaLabel={agentName ? `Book the $199 live setup call for ${agentName}` : "Book the $199 live setup call"}
    >
      Book the $199 live setup call
    </CheckoutButton>
  );
}
