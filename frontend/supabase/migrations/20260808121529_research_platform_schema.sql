/*
# Research Platform Schema

1. Purpose
   Multi-user AI Investment Research Platform. Users research companies, save reports,
   and track a watchlist. Auth-required (sign-in screen), owner-scoped data.

2. New Tables
   - `research_reports`: stores a completed AI research report for a company, owned by a user.
     - id (uuid, pk)
     - user_id (uuid, fk auth.users, default auth.uid())
     - company_name (text, not null)
     - company_ticker (text, nullable)
     - report_data (jsonb, not null) — the full structured report (company, financials, news, summary, sources)
     - created_at (timestamptz, default now())
   - `watchlist`: companies a user follows.
     - id (uuid, pk)
     - user_id (uuid, fk auth.users, default auth.uid())
     - company_name (text, not null)
     - company_ticker (text, nullable)
     - last_change_summary (text, nullable) — latest "what's changed" note
     - last_updated_at (timestamptz, default now())
     - created_at (timestamptz, default now())
     - unique (user_id, company_name)

3. Security
   - RLS enabled on both tables.
   - Owner-scoped CRUD: authenticated users can only access rows they own (auth.uid() = user_id).
   - user_id defaults to auth.uid() so inserts omitting user_id succeed.
*/

CREATE TABLE IF NOT EXISTS research_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  company_name text NOT NULL,
  company_ticker text,
  report_data jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE research_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_reports" ON research_reports;
CREATE POLICY "select_own_reports" ON research_reports
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_reports" ON research_reports;
CREATE POLICY "insert_own_reports" ON research_reports
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_reports" ON research_reports;
CREATE POLICY "update_own_reports" ON research_reports
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_reports" ON research_reports;
CREATE POLICY "delete_own_reports" ON research_reports
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_reports_user_created ON research_reports (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS watchlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  company_name text NOT NULL,
  company_ticker text,
  last_change_summary text,
  last_updated_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE (user_id, company_name)
);

ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_watchlist" ON watchlist;
CREATE POLICY "select_own_watchlist" ON watchlist
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_watchlist" ON watchlist;
CREATE POLICY "insert_own_watchlist" ON watchlist
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_watchlist" ON watchlist;
CREATE POLICY "update_own_watchlist" ON watchlist
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_watchlist" ON watchlist;
CREATE POLICY "delete_own_watchlist" ON watchlist
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_watchlist_user ON watchlist (user_id, created_at DESC);
