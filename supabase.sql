-- Jalankan di Supabase > SQL Editor
create table public.template_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.template_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.template_settings enable row level security;
alter table public.template_admins enable row level security;

grant select on public.template_settings to anon, authenticated;
grant insert, update on public.template_settings to authenticated;
grant select on public.template_admins to authenticated;

create policy "semua boleh baca template" on public.template_settings
  for select to anon, authenticated using (true);

create policy "admin boleh tambah" on public.template_settings
  for insert to authenticated
  with check (exists (select 1 from public.template_admins a where a.user_id = auth.uid()));

create policy "admin boleh ubah" on public.template_settings
  for update to authenticated
  using (exists (select 1 from public.template_admins a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.template_admins a where a.user_id = auth.uid()));

create policy "lihat status admin sendiri" on public.template_admins
  for select to authenticated using (user_id = auth.uid());

-- Setelah membuat user di Authentication > Users, ganti emailnya lalu jalankan:
-- insert into public.template_admins (user_id)
-- select id from auth.users where email = 'email-anda@contoh.com';
