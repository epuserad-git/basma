-- Untuk menjaga proyek free tier tetap aktif. Tidak membaca data apa pun.
create or replace function public.ping() returns int
language sql stable set search_path = '' as $$ select 1 $$;
grant execute on function public.ping() to anon;
