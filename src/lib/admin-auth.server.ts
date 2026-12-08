import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "pv_admin";

export function adminTokenMatches(provided: string | null | undefined, expected: string): boolean {
  if (!provided || !expected) return false;
  const a = createHash("sha256").update(provided).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

export function adminDecision(
  provided: string | null | undefined,
  env: NodeJS.ProcessEnv = process.env,
): "ok" | "unconfigured" | "denied" {
  const expected = env.ADMIN_TOKEN?.trim() ?? "";
  if (!expected) return "unconfigured";
  return adminTokenMatches(provided, expected) ? "ok" : "denied";
}

export function tokenFromRequest(req: Request): string | null {
  const header = req.headers.get("x-admin-token")?.trim();
  if (header) return header;
  const authorization = req.headers.get("authorization")?.trim() ?? "";
  if (authorization.toLowerCase().startsWith("bearer ")) return authorization.slice(7).trim();
  const cookie = req.headers.get("cookie");
  if (!cookie) return null;
  for (const part of cookie.split(";")) {
    const piece = part.trim();
    const eq = piece.indexOf("=");
    if (eq === -1) continue;
    if (piece.slice(0, eq) !== ADMIN_COOKIE) continue;
    try {
      return decodeURIComponent(piece.slice(eq + 1));
    } catch {
      return piece.slice(eq + 1);
    }
  }
  return null;
}

export async function adminCookieValue(): Promise<string | null> {
  const jar = await cookies();
  return jar.get(ADMIN_COOKIE)?.value ?? null;
}
