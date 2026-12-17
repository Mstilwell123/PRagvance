/** Client-safe flag. Must be exactly "true". Default off — no visible gift-page change. */
export function isGiftCheckoutUiEnabled(): boolean {
  return process.env.NEXT_PUBLIC_STRIPE_CHECKOUT_ENABLED?.trim().toLowerCase() === "true";
}

/**
 * Black Friday display is retired. The November 30 sale is over, so /gift shows
 * regular prices. NEXT_PUBLIC_GIFT_BLACK_FRIDAY_ENABLED is ignored.
 */
export function isGiftBlackFridayUiEnabled(): boolean {
  return false;
}

/** Installment UI. Default off. On only when exactly "true". */
export function isGiftInstallmentUiEnabled(): boolean {
  return process.env.NEXT_PUBLIC_GIFT_INSTALLMENTS_ENABLED?.trim().toLowerCase() === "true";
}
