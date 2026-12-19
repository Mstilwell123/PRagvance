/**
 * Whop secrets. ALL CAPS names stay primary so a later Vercel rename works.
 * Mixed-case Production names are a fallback and need no secret re-entry.
 */

function firstTrimmed(...values: Array<string | undefined>): string {
  for (const value of values) {
    const trimmed = value?.trim() ?? "";
    if (trimmed) return trimmed;
  }
  return "";
}

export function readWhopApiKey(env: NodeJS.ProcessEnv = process.env): string {
  return firstTrimmed(env.WHOP_API_KEY, env.Whop_API_KEY);
}

export function readWhopWebhookSecret(env: NodeJS.ProcessEnv = process.env): string {
  return firstTrimmed(env.WHOP_WEBHOOK_SECRET, env.Whop_webhook_secret);
}
