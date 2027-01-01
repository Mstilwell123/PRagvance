"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { SITE } from "@/lib/site";
import { clientLeadAttribution } from "@/lib/attribution";
import { AI_AUDIT_LEAD_SOURCE, validateLead } from "@/lib/lead";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "mt-1 min-h-11 w-full rounded-lg border border-[color:var(--line)] bg-[color:var(--bg-elevated)] px-3 py-2 text-[color:var(--text)]";

export default function AiAuditForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const business = String(data.get("business") || "").trim();
    const website = String(data.get("website") || "").trim();
    const city = String(data.get("city") || "").trim();
    const service = String(data.get("service") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!business || !website || !city || !service || !email) {
      setError("Please fill in business name, website, city, service, and email.");
      return;
    }
    const carried = clientLeadAttribution({});
    const payload = {
      name: business,
      email,
      offer: "General",
      building: `${service} in ${city}`,
      message: [
        "AI Visibility and Foundation Audit request.",
        `Business: ${business}`,
        `Website: ${website}`,
        `City: ${city}`,
        `Service: ${service}`,
      ].join("\n"),
      company_site: String(data.get("company_site") || ""),
      source: AI_AUDIT_LEAD_SOURCE,
      utm: carried.utm,
      ...(carried.attribution ? { attribution: carried.attribution } : {}),
    };
    const v = validateLead(payload);
    if (!v.ok) {
      setError(v.error);
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(
        (err instanceof Error && err.message) ||
          `Something went wrong sending your request. Please email ${SITE.email}.`,
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="ai-audit-form" role="status">
        <h2 className="ai-audit-form-title">Your audit is being prepared</h2>
        <p className="ai-audit-form-copy">
          The AI Visibility and Foundation Audit is being prepared and will be sent to your email. This
          page does not show a score.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="ai-audit-form" method="post" action="/ai-audit" noValidate={false}>
      <h2 className="ai-audit-form-title">Request the free audit</h2>
      <p className="ai-audit-form-copy">
        After you submit, the audit is being prepared and will be sent to your email. We do not show a
        score on this page.
      </p>
      <div aria-hidden="true" className="ai-audit-honeypot">
        <label htmlFor="company_site">Leave this field empty</label>
        <input id="company_site" name="company_site" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="business" className="ai-audit-label">
          Business name
        </label>
        <input id="business" name="business" required maxLength={120} className={fieldClass} />
      </div>
      <div>
        <label htmlFor="website" className="ai-audit-label">
          Website URL
        </label>
        <input id="website" name="website" type="url" required maxLength={300} className={fieldClass} />
      </div>
      <div className="ai-audit-form-row">
        <div>
          <label htmlFor="city" className="ai-audit-label">
            City
          </label>
          <input id="city" name="city" required maxLength={120} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="service" className="ai-audit-label">
            Service
          </label>
          <input id="service" name="service" required maxLength={160} className={fieldClass} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="ai-audit-label">
          Email
        </label>
        <input id="email" name="email" type="email" required className={fieldClass} />
      </div>
      <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="ai-audit-submit">
        {status === "sending" ? "Sending…" : "Request the free audit"}
      </button>
      {error ? (
        <p className="ai-audit-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
