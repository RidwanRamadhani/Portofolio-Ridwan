import { createClient } from '@supabase/supabase-js';

/**
 * Supabase client configuration.
 * Setup SQL tersedia di `supabase/comments_schema.sql` (tabel `comments` + RLS + bucket `comment-avatars`).
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-ref') &&
    !supabaseAnonKey.includes('your_supabase_anon_key')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
