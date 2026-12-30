-- Momen penting (jalankan setelah supabase.sql)
create table if not exists public.momen (
  id uuid primary key default gen_random_uuid(),
  tanggal date not null,
  nama text not null,
  unique (tanggal, nama)
);
alter table public.momen enable row level security;
revoke all on public.momen from anon, authenticated;
grant select, insert, update, delete on public.momen to authenticated;
drop policy if exists momen_baca on public.momen;
drop policy if exists momen_kelola on public.momen;
create policy momen_baca on public.momen for select to authenticated
  using (exists (select 1 from public.anggota a where a.user_id = auth.uid()));
create policy momen_kelola on public.momen for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

insert into public.momen (tanggal, nama) values
  ('2027-01-01', 'Tahun Baru Masehi'),
  ('2027-01-05', 'Isra Mikraj'),
  ('2027-02-08', 'Awal Ramadan (perkiraan)'),
  ('2027-03-10', 'Idulfitri 1448 H'),
  ('2027-04-21', 'Hari Kartini'),
  ('2027-05-02', 'Hari Pendidikan Nasional'),
  ('2027-05-17', 'Iduladha 1448 H'),
  ('2027-06-01', 'Hari Lahir Pancasila'),
  ('2027-06-06', 'Tahun Baru Islam 1449 H'),
  ('2027-07-23', 'Hari Anak Nasional'),
  ('2027-08-15', 'Maulid Nabi'),
  ('2027-08-17', 'Hari Kemerdekaan RI'),
  ('2027-10-22', 'Hari Santri'),
  ('2027-10-28', 'Hari Sumpah Pemuda'),
  ('2027-11-10', 'Hari Pahlawan'),
  ('2027-11-25', 'Hari Guru Nasional'),
  ('2027-12-22', 'Hari Ibu'),
  ('2027-12-26', 'Isra Mikraj')
on conflict (tanggal, nama) do nothing;
