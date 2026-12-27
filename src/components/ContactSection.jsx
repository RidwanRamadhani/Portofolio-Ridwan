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
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/content';
import { getComments, addComment } from '../services/commentStorage';
import { RevealHeading, RevealLabel, RevealParagraph } from './TextReveal';

function SocialIcon({ id }) {
  if (id === 'linkedin') return <Linkedin className="h-5 w-5 text-blue-600" />;
  if (id === 'github') return <Github className="h-5 w-5 text-slate-800" />;
  return <Mail className="h-5 w-5 text-rose-500" />;
}

export default function ContactSection() {
  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState({ type: '', text: '' });
  const [sendingContact, setSendingContact] = useState(false);

  // Comments state
  const [comments, setComments] = useState([]);
  const [commentForm, setCommentForm] = useState({ name: '', message: '', avatarUrl: '' });
  const [photoError, setPhotoError] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    getComments().then(setComments);
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const formKey = import.meta.env.VITE_FORM_KEY;

    if (!formKey || formKey === 'your_web3forms_access_key_here') {
      setContactStatus({
        type: 'info',
        text: 'VITE_FORM_KEY belum dikonfigurasi di .env. Anda tetap dapat menghubungi langsung melalui email rramadhani738@gmail.com.',
      });
      return;
    }

    setSendingContact(true);
    setContactStatus({ type: '', text: '' });

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: formKey,
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
          subject: `Pesan Portofolio dari ${contactForm.name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setContactStatus({ type: 'success', text: 'Pesan berhasil dikirim! Terima kasih sudah menghubungi.' });
        setContactForm({ name: '', email: '', message: '' });
      } else {
        setContactStatus({ type: 'error', text: data.message || 'Gagal mengirim pesan. Coba lagi nanti.' });
      }
    } catch {
      setContactStatus({ type: 'error', text: 'Terjadi kesalahan jaringan saat mengirim pesan.' });
    } finally {
      setSendingContact(false);
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    setPhotoError('');
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('Ukuran file maksimal 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setCommentForm((prev) => ({ ...prev, avatarUrl: String(reader.result || '') }));
    };
    reader.readAsDataURL(file);
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentForm.name.trim() || !commentForm.message.trim()) return;
    setSubmittingComment(true);
    const updated = await addComment(commentForm);
    setComments(updated);
    setCommentForm({ name: '', message: '', avatarUrl: '' });
    setSubmittingComment(false);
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
                    placeholder="Pesan Anda"
                    value={contactForm.message}
                    onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white"
                  />
                </div>

                {contactStatus.text && (
                  <div
                    className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                      contactStatus.type === 'success'
                        ? 'bg-emerald-50 text-emerald-700'
                        : contactStatus.type === 'error'
                        ? 'bg-rose-50 text-rose-700'
                        : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {contactStatus.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{contactStatus.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sendingContact}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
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
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-blue-600" />
                <RevealHeading as="h3" className="font-display text-lg font-bold text-slate-900">
                  Tulis Komentar
                </RevealHeading>
              </div>

              <form onSubmit={handleCommentSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Nama</label>
                  <input
                    type="text"
                    required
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
                    {commentForm.avatarUrl ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={commentForm.avatarUrl}
                            alt="Preview avatar"
                            className="h-10 w-10 rounded-full object-cover"
                          />
                          <span className="text-xs font-medium text-slate-700">
                            Foto siap diunggah
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCommentForm((p) => ({ ...p, avatarUrl: '' }))}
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

                <button
                  type="submit"
                  disabled={submittingComment}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  Kirim Komentar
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
                {comments.map((c) => (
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
                ))}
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
