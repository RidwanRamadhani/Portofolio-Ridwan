import React, { useEffect, useState } from 'react';
import {
  User,
  Mail,
  MessageSquare,
  Send,
  ExternalLink,
  Upload,
  X,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  Info,
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/content';
import { isSupabaseConfigured, isSecretKeyInBrowser } from '../lib/supabase';
import {
  getComments,
  addComment,
  normalizeCommentRow,
  subscribeToComments,
  unsubscribeCommentsChannel,
} from '../services/commentStorage';
import { RevealHeading, RevealLabel, RevealParagraph } from './TextReveal';

const TARGET_EMAIL = 'rramadhani738@gmail.com';
const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

function SocialIcon({ id }) {
  if (id === 'linkedin') return <Linkedin className="h-5 w-5 text-blue-600" />;
  if (id === 'github') return <Github className="h-5 w-5 text-slate-800" />;
  return <Mail className="h-5 w-5 text-rose-500" />;
}

function getWeb3FormsKey() {
  const raw =
    import.meta.env.VITE_FORM_KEY ||
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    '';
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'your_web3forms_access_key_here') return '';
  return trimmed;
}

export default function ContactSection() {
  // Contact form state (Web3Forms)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState({ type: '', text: '', showFallback: false });
  const [sendingContact, setSendingContact] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Comments state (Supabase Realtime)
  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(true);
  const [commentForm, setCommentForm] = useState({
    name: '',
    message: '',
    avatarFile: null,
    avatarPreview: '',
  });
  const [photoError, setPhotoError] = useState('');
  const [commentStatus, setCommentStatus] = useState({ type: '', text: '' });
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingComments(true);

    getComments()
      .then((rows) => {
        if (!active) return;
        setComments(rows);
      })
      .catch((err) => {
        if (!active) return;
        setCommentStatus({
          type: 'error',
          text: err?.message || 'Gagal memuat komentar dari Supabase.',
        });
      })
      .finally(() => {
        if (active) setLoadingComments(false);
      });

    const channel = subscribeToComments((payload) => {
      if (!active) return;
      if (payload.eventType === 'INSERT' && payload.new) {
        const incoming = normalizeCommentRow(payload.new);
        setComments((prev) => {
          if (prev.some((c) => c.id === incoming.id)) return prev;
          return [incoming, ...prev];
        });
      } else if (payload.eventType === 'UPDATE' && payload.new) {
        const updated = normalizeCommentRow(payload.new);
        setComments((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      } else if (payload.eventType === 'DELETE' && payload.old) {
        setComments((prev) => prev.filter((c) => c.id !== payload.old.id));
      }
    });

    return () => {
      active = false;
      unsubscribeCommentsChannel(channel);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(TARGET_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent('Pesan Portofolio - Ridwan Ramadhani');
    const body = encodeURIComponent(
      `Nama: ${contactForm.name}\nEmail: ${contactForm.email}\n\n${contactForm.message}`
    );
    return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const accessKey = getWeb3FormsKey();

    if (!accessKey) {
      setContactStatus({
        type: 'info',
        text: 'Pengiriman otomatis sedang tidak aktif saat ini. Anda tetap bisa mengirim pesan langsung lewat aplikasi email Anda.',
        showFallback: true,
      });
      return;
    }

    setSendingContact(true);
    setContactStatus({ type: '', text: '', showFallback: false });

    try {
      const senderEmail = contactForm.email.trim();
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: contactForm.name.trim(),
          email: senderEmail,
          replyto: senderEmail,
          message: contactForm.message.trim(),
          subject: 'Pesan Portofolio - Ridwan Ramadhani',
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setContactStatus({
          type: 'success',
          text: 'Pesan berhasil dikirim! Terima kasih sudah menghubungi Ridwan.',
          showFallback: false,
        });
        setContactForm({ name: '', email: '', message: '' });
      } else {
        setContactStatus({
          type: 'error',
          text: data.message || 'Gagal mengirim pesan. Gunakan tombol email langsung di bawah agar pesan tidak hilang.',
          showFallback: true,
        });
      }
    } catch {
      setContactStatus({
        type: 'error',
        text: 'Terjadi gangguan jaringan saat mengirim pesan. Silakan kirim langsung lewat email di bawah.',
        showFallback: true,
      });
    } finally {
      setSendingContact(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    setPhotoError('');
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setPhotoError('Hanya file gambar (JPG, PNG, WEBP, GIF) yang diperbolehkan.');
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      setPhotoError('Ukuran file maksimal 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setCommentForm((prev) => ({
        ...prev,
        avatarFile: file,
        avatarPreview: String(reader.result || ''),
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    const cleanName = commentForm.name.trim();
    const cleanMessage = commentForm.message.trim();

    if (cleanName.length < 2 || cleanName.length > 60) {
      setCommentStatus({ type: 'error', text: 'Nama harus antara 2 hingga 60 karakter.' });
      return;
    }
    if (cleanMessage.length < 2 || cleanMessage.length > 1000) {
      setCommentStatus({ type: 'error', text: 'Komentar harus antara 2 hingga 1000 karakter.' });
      return;
    }

    setSubmittingComment(true);
    setCommentStatus({ type: '', text: '' });

    try {
      const { inserted, uploadWarning } = await addComment({
        name: cleanName,
        message: cleanMessage,
        avatarFile: commentForm.avatarFile,
        avatarDataUrl: commentForm.avatarPreview,
      });

      setComments((prev) => {
        if (prev.some((c) => c.id === inserted.id)) return prev;
        return [inserted, ...prev];
      });

      setCommentForm({ name: '', message: '', avatarFile: null, avatarPreview: '' });
      setPhotoError('');
      setCommentStatus({
        type: 'success',
        text: uploadWarning
          ? `Komentar tersimpan. Catatan: ${uploadWarning}`
          : 'Komentar berhasil dikirim!',
      });
    } catch (err) {
      setCommentStatus({
        type: 'error',
        text: err?.message || 'Gagal menyimpan komentar. Silakan coba lagi.',
      });
    } finally {
      setSubmittingComment(false);
    }
  };

  const formatDate = (iso) => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  };

  return (
    <section id="contact" className="bg-topo-light relative w-full pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Hubungi + Find Me */}
          <div className="space-y-6 lg:col-span-5">
            {/* Hubungi Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
              <RevealHeading as="h3" className="font-display text-2xl font-extrabold text-slate-900">
                Hubungi
              </RevealHeading>
              <RevealParagraph className="mt-1 text-xs text-slate-500 sm:text-sm">
                Ada yang mau didiskusikan? Langsung kirim pesan aja ya..!
              </RevealParagraph>

              <form onSubmit={handleContactSubmit} className="mt-5 space-y-3.5">
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    placeholder="Nama Anda"
                    value={contactForm.name}
                    onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white"
                  />
                </div>

                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="Email Anda"
                    value={contactForm.email}
                    onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white"
                  />
                </div>

                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <textarea
                    required
                    rows={4}
                    minLength={5}
                    maxLength={2000}
                    placeholder="Pesan Anda"
                    value={contactForm.message}
                    onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white"
                  />
                </div>

                {contactStatus.text && (
                  <div
                    className={`space-y-2.5 rounded-xl p-3 text-xs ${
                      contactStatus.type === 'success'
                        ? 'bg-emerald-50 text-emerald-700'
                        : contactStatus.type === 'error'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {contactStatus.type === 'success' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      ) : contactStatus.type === 'error' ? (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      ) : (
                        <Info className="mt-0.5 h-4 w-4 shrink-0" />
                      )}
                      <span>{contactStatus.text}</span>
                    </div>

                    {contactStatus.showFallback && (
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-blue-700"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Kirim via Email
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          {copiedEmail ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedEmail ? 'Tersalin!' : TARGET_EMAIL}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sendingContact}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98] disabled:opacity-60"
                >
                  {sendingContact ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {sendingContact ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
              </form>
            </div>

            {/* Find Me Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
              <RevealHeading as="h3" className="font-display text-lg font-bold text-slate-900">
                Find Me
              </RevealHeading>
              <div className="mt-4 space-y-2.5">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 transition hover:border-blue-200 hover:bg-blue-50/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm">
                        <SocialIcon id={item.id} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{item.handle}</p>
                        <p className="text-[11px] text-slate-500">{item.name}</p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400 transition group-hover:text-blue-600" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Tulis Komentar + Daftar Komentar */}
          <div className="space-y-6 lg:col-span-7">
            {/* Tulis Komentar Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                  <RevealHeading as="h3" className="font-display text-lg font-bold text-slate-900">
                    Tulis Komentar
                  </RevealHeading>
                </div>

                {/* Connection Status Badge */}
                {isSecretKeyInBrowser ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                    Key Tidak Valid
                  </span>
                ) : isSupabaseConfigured ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Realtime Aktif
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Mode Lokal
                  </span>
                )}
              </div>

              <form onSubmit={handleCommentSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Nama</label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={60}
                    placeholder="Masukkan nama kamu"
                    value={commentForm.name}
                    onChange={(e) => setCommentForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Komentar
                  </label>
                  <textarea
                    required
                    rows={3}
                    minLength={2}
                    maxLength={1000}
                    placeholder="Tulis komentar kamu di sini..."
                    value={commentForm.message}
                    onChange={(e) => setCommentForm((p) => ({ ...p, message: e.target.value }))}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Foto Profil <span className="font-normal text-slate-400">(opsional)</span>
                  </label>

                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-3">
                    {commentForm.avatarPreview ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={commentForm.avatarPreview}
                            alt="Preview avatar"
                            className="h-10 w-10 rounded-full object-cover"
                          />
                          <span className="text-xs font-medium text-slate-700">
                            Foto siap diunggah
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setCommentForm((p) => ({ ...p, avatarFile: null, avatarPreview: '' }))
                          }
                          className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex cursor-pointer flex-col items-center justify-center py-2 text-center">
                        <div className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100">
                          <Upload className="h-3.5 w-3.5" />
                          Choose Profile Photo
                        </div>
                        <span className="mt-1.5 text-[11px] text-slate-400">Max file size 5MB</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                  {photoError && <p className="mt-1 text-xs text-rose-600">{photoError}</p>}
                </div>

                {commentStatus.text && (
                  <div
                    className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                      commentStatus.type === 'success'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {commentStatus.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{commentStatus.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submittingComment}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98] disabled:opacity-60"
                >
                  {submittingComment ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {submittingComment ? 'Mengirim...' : 'Kirim Komentar'}
                </button>
              </form>
            </div>

            {/* Komentar List Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.06)]">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <MessageSquare className="h-4 w-4 text-blue-600" />
                <RevealHeading as="h3" className="font-display text-base font-bold text-slate-900">
                  Komentar ({comments.length})
                </RevealHeading>
              </div>

              <div className="custom-scrollbar mt-4 max-h-[340px] space-y-3 overflow-y-auto pr-1">
                {loadingComments ? (
                  <div className="flex items-center justify-center gap-2 py-8 text-xs text-slate-500">
                    <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                    Memuat komentar...
                  </div>
                ) : comments.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-400">
                    Belum ada komentar. Jadilah yang pertama menulis komentar!
                  </p>
                ) : (
                  comments.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                    >
                      {c.avatarUrl ? (
                        <img
                          src={c.avatarUrl}
                          alt={c.name}
                          className="h-9 w-9 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                          {c.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs font-bold text-slate-900">{c.name}</p>
                          <span className="shrink-0 text-[11px] text-slate-400">
                            {formatDate(c.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{c.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-xs text-slate-500">
          <RevealLabel>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </RevealLabel>
        </footer>
      </div>
    </section>
  );
}
