-- Reverses 0003_touchpoints.up.sql. NOT APPLIED.
DROP INDEX IF EXISTS touchpoints_at_idx;
DROP INDEX IF EXISTS touchpoints_email_idx;
DROP INDEX IF EXISTS touchpoints_vid_idx;
DROP TABLE IF EXISTS touchpoints;
