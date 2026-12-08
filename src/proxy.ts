import { NextResponse, type NextRequest } from "next/server";
import { adminDecision } from "@/lib/admin-auth.server";
import {
  ATTR_MAX_AGE_SEC,
  FIRST_TOUCH_COOKIE,
  LAST_TOUCH_COOKIE,
  decideAttribution,
  encodeTouch,
  incomingFromSearch,
} from "@/lib/attribution";

const COOKIE = {
  httpOnly: false,
  sameSite: "lax" as const,
  secure: true,
  path: "/",
  maxAge: ATTR_MAX_AGE_SEC,
};

const NOINDEX = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };

function adminGate(request: NextRequest): NextResponse | null {
  if (!request.nextUrl.pathname.startsWith("/admin")) return null;
  const decision = adminDecision(request.cookies.get("pv_admin")?.value);
  if (decision === "ok") return null;
  if (decision === "unconfigured") {
    return new NextResponse("Not found", { status: 404, headers: NOINDEX });
  }
  const html = `<!doctype html><html lang="en"><head><meta name="robots" content="noindex,nofollow"><title>Video attribution</title></head><body><main><h1>Video attribution</h1><p>Enter the admin token to see video results.</p><form id="admin-token-form"><label for="admin-token">Admin token</label><input id="admin-token" name="token" type="password" autocomplete="current-password" required><button type="submit">Continue</button></form><p id="admin-token-error" role="alert"></p><script>document.getElementById("admin-token-form").addEventListener("submit",async function(event){event.preventDefault();var token=new FormData(event.currentTarget).get("token");var res=await fetch("/api/admin/session",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({token:token})});if(res.ok){location.reload();return;}document.getElementById("admin-token-error").textContent="That token was not accepted.";});</script></main></body></html>`;
  return new NextResponse(html, { status: 401, headers: { ...NOINDEX, "Content-Type": "text/html; charset=utf-8" } });
}

/** Sets pv_attr on the first tagged landing and pv_attr_last on every later one. */
export function proxy(request: NextRequest) {
  const blocked = adminGate(request);
  if (blocked) return blocked;
  const response = NextResponse.next();
  const incoming = incomingFromSearch(request.nextUrl.searchParams, request.nextUrl.pathname, Date.now());
  if (!incoming) return response;
  const decision = decideAttribution(
    request.cookies.get(FIRST_TOUCH_COOKIE)?.value,
    request.cookies.get(LAST_TOUCH_COOKIE)?.value,
    incoming,
    Date.now(),
  );
  if (decision.setFirst && decision.first) {
    response.cookies.set(FIRST_TOUCH_COOKIE, encodeTouch(decision.first), COOKIE);
  }
  if (decision.setLast && decision.last) {
    response.cookies.set(LAST_TOUCH_COOKIE, encodeTouch(decision.last), COOKIE);
  }
  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
