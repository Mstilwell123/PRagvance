import type { GiftPlan, GiftTier } from "@/lib/checkout/gift.server";
import {
  WHOP_PLANS,
  isWhopPlanKey,
  type WhopEnvironment,
  type WhopPlanKey,
} from "./catalog";

export function planIdFor(environment: WhopEnvironment, key: WhopPlanKey): string | null {
  return WHOP_PLANS[environment][key];
}

export function giftPlanKey(tier: GiftTier, plan: GiftPlan): WhopPlanKey | null {
  if (tier === "starter" && plan === "full") return "gift_starter";
  if (tier === "headstart" && plan === "installment") return "gift_headstart_installment";
  if (tier === "builder" && plan === "installment") return "gift_builder_installment";
  return null;
}

/** Resolve a plan id from either catalog. Metadata product wins when both are present. */
export function planKeyForPlanId(planId: string | null | undefined): WhopPlanKey | null {
  if (!planId) return null;
  const environments: WhopEnvironment[] = ["sandbox", "production"];
  for (const environment of environments) {
    for (const [key, id] of Object.entries(WHOP_PLANS[environment])) {
      if (id === planId && isWhopPlanKey(key)) return key;
    }
  }
  return null;
}
