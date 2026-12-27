import { supabase, isSupabaseConfigured, isSecretKeyInBrowser } from '../lib/supabase';

const STORAGE_KEY = 'ridwan_portfolio_comments_v1';
const AVATAR_BUCKET = 'comment-avatars';
const MAX_AVATAR_BYTES = 5 * 1024 * 1024;
const COMMENTS_LIMIT = 50;

export function normalizeCommentRow(row) {
  return {
    id: row.id,
    name: row.name,
    message: row.comment ?? row.message ?? '',
    avatarUrl: row.avatar_url ?? row.avatarUrl ?? '',
    createdAt: row.created_at ?? row.createdAt ?? new Date().toISOString(),
  };
}

function getLocalFallbackComments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(normalizeCommentRow) : [];
  } catch {
    return [];
  }
}

export function formatSupabaseError(err) {
  const msg = String(err?.message || err || '');
  if (isSecretKeyInBrowser || msg.toLowerCase().includes('secret api key')) {
    return 'Konfigurasi Supabase memakai Secret Key di browser. Ganti dengan Anon Key atau Publishable Key (sb_publishable_...) di environment variables.';
  }
  if (
    msg.toLowerCase().includes('row-level security') ||
    msg.toLowerCase().includes('permission denied') ||
    err?.code === '42501'
  ) {
    return 'Akses ditolak oleh Row Level Security (RLS) Supabase. Pastikan policy SELECT dan INSERT publik untuk tabel comments sudah aktif.';
  }
  return msg || 'Terjadi kesalahan koneksi ke Supabase.';
}

async function uploadOptionalAvatar(avatarFile) {
  if (!avatarFile || !supabase) return { url: null, uploadWarning: '' };
  if (!avatarFile.type.startsWith('image/') || avatarFile.size > MAX_AVATAR_BYTES) {
    return { url: null, uploadWarning: 'Foto profil dilewati karena bukan gambar valid atau melebihi 5MB.' };
  }

  try {
    const ext = avatarFile.name.split('.').pop()?.toLowerCase() || 'jpg';
    const filePath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(AVATAR_BUCKET)
      .upload(filePath, avatarFile, {
        cacheControl: '3600',
        upsert: false,
        contentType: avatarFile.type,
      });

    if (uploadError) {
      return {
        url: null,
        uploadWarning: `Upload foto profil gagal (${uploadError.message}), komentar tetap disimpan tanpa avatar.`,
      };
    }

    const { data } = supabase.storage.from(AVATAR_BUCKET).getPublicUrl(filePath);
    return { url: data?.publicUrl || null, uploadWarning: '' };
  } catch (err) {
    return {
      url: null,
      uploadWarning: `Upload foto profil gagal (${err?.message || 'error'}), komentar tetap disimpan tanpa avatar.`,
    };
  }
}

export async function getComments() {
  if (isSecretKeyInBrowser) {
    throw new Error(formatSupabaseError());
  }
  if (!isSupabaseConfigured || !supabase) {
    return getLocalFallbackComments();
  }

  const { data, error } = await supabase
    .from('comments')
    .select('id, name, comment, avatar_url, created_at')
    .order('created_at', { ascending: false })
    .limit(COMMENTS_LIMIT);

  if (error) {
    throw new Error(formatSupabaseError(error));
  }

  return (data || []).map(normalizeCommentRow);
}

export async function addComment({ name, message, avatarFile = null, avatarDataUrl = '' }) {
  const cleanName = name.trim();
  const cleanComment = message.trim();

  if (isSecretKeyInBrowser) {
    throw new Error(formatSupabaseError());
  }

  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalFallbackComments();
    const inserted = {
      id: `comment-${Date.now()}`,
      name: cleanName,
      message: cleanComment,
      avatarUrl: avatarDataUrl || '',
      createdAt: new Date().toISOString(),
    };
    const updated = [inserted, ...current];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }
    return { inserted, uploadWarning: '' };
  }

  const { url: avatarUrl, uploadWarning } = await uploadOptionalAvatar(avatarFile);

  const { data, error } = await supabase
    .from('comments')
    .insert([
      {
        name: cleanName,
        comment: cleanComment,
        avatar_url: avatarUrl,
      },
    ])
    .select('id, name, comment, avatar_url, created_at')
    .single();

  if (error) {
    throw new Error(formatSupabaseError(error));
  }

  return {
    inserted: normalizeCommentRow(data),
    uploadWarning,
  };
}

export function subscribeToComments(onChange) {
  if (!isSupabaseConfigured || !supabase) return null;

  const channel = supabase
    .channel('public-comments-realtime')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'comments' },
      (payload) => {
        onChange(payload);
      }
    )
    .subscribe();

  return channel;
}

export function unsubscribeCommentsChannel(channel) {
  if (channel && supabase) {
    supabase.removeChannel(channel);
  }
}
