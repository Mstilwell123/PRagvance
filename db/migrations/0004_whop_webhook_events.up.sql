-- Reference schema for Whop webhook dedupe. The running app stores the same
-- fields in KV (whop:webhook:{webhook_id}) until Postgres is provisioned.
CREATE TABLE IF NOT EXISTS whop_webhook_events (
  webhook_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  processed_at TIMESTAMPTZ,
  status TEXT NOT NULL CHECK (status IN ('received', 'processed', 'failed'))
);
