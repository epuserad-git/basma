-- Pengerasan keamanan. Jalankan sekali setelah supabase.sql dan momen.sql (aman diulang).

-- Fungsi bantu tidak perlu bisa dipanggil tanpa login
revoke execute on function public.is_admin(), public.boleh(uuid) from public, anon;
grant execute on function public.is_admin(), public.boleh(uuid) to authenticated;

-- Batas data di server: batas di formulir bisa dilewati lewat API langsung.
-- "not valid" = data lama tidak diperiksa, hanya penyimpanan baru.
alter table public.jenjang drop constraint if exists jenjang_batas;
alter table public.jenjang add constraint jenjang_batas check (
  char_length(nama) <= 40
  and warna ~ '^#[0-9a-fA-F]{6}$'
  and jsonb_typeof(template) = 'object'
  and octet_length(template::text) <= 5000000
) not valid;

alter table public.konten drop constraint if exists konten_batas;
alter table public.konten add constraint konten_batas check (
  char_length(judul) <= 120
  and char_length(platform) <= 20
  and char_length(caption) <= 20000
) not valid;

alter table public.momen drop constraint if exists momen_batas;
alter table public.momen add constraint momen_batas check (char_length(nama) <= 80) not valid;
