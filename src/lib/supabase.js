import { createClient } from '@supabase/supabase-js';

/**
 * Supabase client configuration with safe browser-key validation.
 * SQL & Realtime setup: `supabase/comments_schema.sql`.
 */
const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const rawKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  ''
).trim();

const isPlaceholder =
  !rawUrl ||
  !rawKey ||
  rawUrl.includes('your-project-ref') ||
  rawKey.includes('your_supabase');

export const isSecretKeyInBrowser = rawKey.startsWith('sb_secret_');

export const isSupabaseConfigured = Boolean(!isPlaceholder && !isSecretKeyInBrowser);

export const supabase = isSupabaseConfigured ? createClient(rawUrl, rawKey) : null;
