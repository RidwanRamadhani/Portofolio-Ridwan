import { supabase, isSupabaseConfigured } from '../lib/supabase';

const STORAGE_KEY = 'ridwan_portfolio_comments_v1';
const AVATAR_BUCKET = 'comment-avatars';
const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

function normalizeRow(row) {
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
    return Array.isArray(parsed) ? parsed.map(normalizeRow) : [];
  } catch {
    return [];
  }
}

async function uploadOptionalAvatar(avatarFile) {
  if (!avatarFile || !supabase) return null;
  if (!avatarFile.type.startsWith('image/') || avatarFile.size > MAX_AVATAR_BYTES) {
    return null;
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

    if (uploadError) return null;

    const { data } = supabase.storage.from(AVATAR_BUCKET).getPublicUrl(filePath);
    return data?.publicUrl || null;
  } catch {
    // Jika upload avatar gagal, komentar tetap disimpan tanpa avatar
    return null;
  }
}

export async function getComments() {
  if (!isSupabaseConfigured || !supabase) {
    return getLocalFallbackComments();
  }

  const { data, error } = await supabase
    .from('comments')
    .select('id, name, comment, avatar_url, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Gagal memuat komentar dari database.');
  }

  return (data || []).map(normalizeRow);
}

export async function addComment({ name, message, avatarFile = null, avatarDataUrl = '' }) {
  const cleanName = name.trim();
  const cleanComment = message.trim();

  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalFallbackComments();
    const nextItem = {
      id: `comment-${Date.now()}`,
      name: cleanName,
      message: cleanComment,
      avatarUrl: avatarDataUrl || '',
      createdAt: new Date().toISOString(),
    };
    const updated = [nextItem, ...current];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }
    return updated;
  }

  // Opsional upload avatar ke Storage; jika gagal tetap simpan komentar dengan avatar_url null
  const avatarUrl = await uploadOptionalAvatar(avatarFile);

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
    throw new Error(error.message || 'Gagal menyimpan komentar.');
  }

  const inserted = normalizeRow(data);
  const existing = await getComments();
  const merged = [inserted, ...existing.filter((item) => item.id !== inserted.id)];
  return merged;
}
