/**
 * Storage adapter for portfolio comments.
 * Currently backed by localStorage; swap the implementation of these three
 * functions to connect Firebase Firestore or Supabase without touching UI components.
 */

const STORAGE_KEY = 'ridwan_portfolio_comments_v1';

const DEFAULT_COMMENTS = [
  {
    id: 'seed-1',
    name: 'Pengunjung',
    message: 'Portofolionya rapi dan interaktif, sukses terus untuk proyek-proyek berikutnya!',
    avatarUrl: '',
    createdAt: '2026-12-20T09:30:00.000Z',
  },
];

export async function getComments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COMMENTS));
      return DEFAULT_COMMENTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_COMMENTS;
  } catch {
    return DEFAULT_COMMENTS;
  }
}

export async function addComment({ name, message, avatarUrl = '' }) {
  const current = await getComments();
  const nextItem = {
    id: `comment-${Date.now()}`,
    name: name.trim(),
    message: message.trim(),
    avatarUrl,
    createdAt: new Date().toISOString(),
  };
  const updated = [nextItem, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors if avatar data URL is large
  }
  return updated;
}
