-- Reference schema for the append-only video touchpoint log. NOT APPLIED. Not provisioned.
-- Current implementation appends the same record in KV at touchpoints:log
-- and dedupes source_ref in the set touchpoints:refs
-- (see src/lib/touchpoints.server.ts). Uses the existing Upstash Redis / Vercel KV store.
CREATE TABLE IF NOT EXISTS touchpoints (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('lead', 'booked', 'canceled', 'paid', 'refunded')),
  vid TEXT,
  email TEXT NOT NULL,
  at TIMESTAMPTZ NOT NULL,
  amount_cents INTEGER,
  currency TEXT,
  source_ref TEXT NOT NULL UNIQUE,
  first_touch_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS touchpoints_vid_idx ON touchpoints (vid);
CREATE INDEX IF NOT EXISTS touchpoints_email_idx ON touchpoints (email);
CREATE INDEX IF NOT EXISTS touchpoints_at_idx ON touchpoints (at);
