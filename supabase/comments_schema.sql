-- Skrip SQL siap pakai & idempotent untuk Supabase SQL Editor
-- Tabel komentar publik portofolio Ridwan Ramadhani

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 60),
  comment text not null check (char_length(trim(comment)) between 2 and 1000),
  avatar_url text,
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.comments enable row level security;

-- Policy SELECT publik
drop policy if exists "Public can read comments" on public.comments;
create policy "Public can read comments"
  on public.comments
  for select
  to anon, authenticated
  using (true);

-- Policy INSERT publik dengan validasi panjang teks
drop policy if exists "Public can insert comments" on public.comments;
create policy "Public can insert comments"
  on public.comments
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 2 and 60
    and char_length(trim(comment)) between 2 and 1000
  );

-- Opsional: Storage bucket untuk foto profil komentar (maks 5MB, khusus gambar)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'comment-avatars',
  'comment-avatars',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

drop policy if exists "Public can view comment avatars" on storage.objects;
create policy "Public can view comment avatars"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'comment-avatars');

drop policy if exists "Public can upload comment avatars" on storage.objects;
create policy "Public can upload comment avatars"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'comment-avatars');

-- Aktifkan Supabase Realtime untuk tabel comments (aman jika sudah terdaftar)
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'comments'
  ) then
    alter publication supabase_realtime add table public.comments;
  end if;
end $$;
