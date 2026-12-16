-- Idempotent DDL for the Delta Updates Next.js app.
-- The Supabase project already contains an externally managed schema (site_config,
-- admins, pending_users, media, native_auth migrations). drizzle-kit push cannot be
-- used against it because it compares against drizzle's snapshot and can prompt for
-- destructive fixes (e.g. truncating articles). All schema changes go through here:
--   npm run db:sync

-- 1. Article engagement counters (additive; DEFAULT fills existing rows).
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS views integer NOT NULL DEFAULT 0;
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS likes integer NOT NULL DEFAULT 0;
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS shares integer NOT NULL DEFAULT 0;

-- 2. Comment location shown under a reader's name (nullable; other app unaffected).
ALTER TABLE public.comments ADD COLUMN IF NOT EXISTS author_location text;

-- 3. Reader poll votes (this app's own feature).
CREATE TABLE IF NOT EXISTS public.poll_votes (
  id              serial PRIMARY KEY,
  poll_question   text   NOT NULL,
  option_selected text   NOT NULL,
  voter_ip_hash   text,
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS poll_votes_question_idx
  ON public.poll_votes (poll_question, option_selected);

-- 4. News tip inbox (this app's own feature).
CREATE TABLE IF NOT EXISTS public.news_tips (
  id               serial PRIMARY KEY,
  headline         text   NOT NULL,
  description      text   NOT NULL,
  location         text   NOT NULL,
  reporter_contact text,
  is_anonymous     boolean NOT NULL DEFAULT false,
  status           text   NOT NULL DEFAULT 'new',
  created_at       timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS news_tips_status_idx
  ON public.news_tips (status, created_at DESC);

-- 5. Media library (uploads stored in Supabase Storage; this table holds the URLs).
CREATE TABLE IF NOT EXISTS public.media (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url        text NOT NULL,
  name       text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS media_created_at_idx
  ON public.media (created_at DESC);

-- 6. Optional photo credit shown under an article's hero image.
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS image_credit text;

-- 7. Persistent login rate limiting (replaces an in-process-memory limiter,
-- which resets on every cold start / serverless instance and so barely
-- slows down a brute-force attempt against /api/auth/login).
CREATE TABLE IF NOT EXISTS public.rate_limits (
  key        text PRIMARY KEY,
  count      integer NOT NULL DEFAULT 1,
  reset_at   timestamptz NOT NULL
);

-- 8. Row Level Security: HELD BACK pending confirmation that no other app/client
-- reads or writes these tables via Supabase's REST/Realtime API (PostgREST)
-- with the anon key. Enabling it with no policies (as below) would lock that
-- access path out entirely. This app's own DATABASE_URL pool connection is
-- unaffected either way. Uncomment and run once confirmed safe:
--
-- ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.pending_users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.news_tips ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.poll_votes ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;
