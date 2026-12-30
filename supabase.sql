-- Jalankan seluruh isi file ini sekali di Supabase > SQL Editor
create table if not exists public.jenjang (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  urutan int not null default 0,
  warna text not null default '#5c0e22',
  template jsonb not null default '{}'::jsonb
);
create table if not exists public.konten (
  id uuid primary key default gen_random_uuid(),
  jenjang_id uuid not null references public.jenjang(id) on delete cascade,
  tanggal date not null,
  judul text not null,
  platform text not null default 'Instagram',
  status text not null default 'Ide' check (status in ('Ide','Desain','Siap','Terbit')),
  caption text not null default ''
);
-- role admin: semua jenjang. role editor: hanya jenjang_id miliknya.
create table if not exists public.anggota (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('admin','editor')),
  jenjang_id uuid references public.jenjang(id) on delete cascade
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.anggota where user_id = auth.uid() and role = 'admin') $$;

create or replace function public.boleh(j uuid) returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.anggota where user_id = auth.uid() and (role = 'admin' or jenjang_id = j)) $$;

alter table public.jenjang enable row level security;
alter table public.konten enable row level security;
alter table public.anggota enable row level security;

revoke all on public.jenjang, public.konten, public.anggota from anon, authenticated;
grant select, insert, update, delete on public.jenjang, public.konten to authenticated;
grant select on public.anggota to authenticated;

drop policy if exists jenjang_baca on public.jenjang;
drop policy if exists jenjang_tambah on public.jenjang;
drop policy if exists jenjang_ubah on public.jenjang;
drop policy if exists jenjang_hapus on public.jenjang;
drop policy if exists konten_semua on public.konten;
drop policy if exists anggota_sendiri on public.anggota;

create policy jenjang_baca on public.jenjang for select to authenticated using (public.boleh(id));
-- upsert memerlukan izin insert untuk baris milik editor juga
create policy jenjang_tambah on public.jenjang for insert to authenticated with check (public.boleh(id));
create policy jenjang_ubah on public.jenjang for update to authenticated using (public.boleh(id)) with check (public.boleh(id));
create policy jenjang_hapus on public.jenjang for delete to authenticated using (public.is_admin());
create policy konten_semua on public.konten for all to authenticated using (public.boleh(jenjang_id)) with check (public.boleh(jenjang_id));
create policy anggota_sendiri on public.anggota for select to authenticated using (user_id = auth.uid());

create or replace function public.jaga_jenjang() returns trigger
language plpgsql set search_path = '' as $$
begin
  if auth.uid() is not null and not public.is_admin()
     and (new.nama, new.urutan, new.warna) is distinct from (old.nama, old.urutan, old.warna) then
    raise exception 'Hanya admin yang boleh mengubah nama, urutan, atau warna jenjang';
  end if;
  return new;
end $$;
drop trigger if exists jaga_jenjang on public.jenjang;
create trigger jaga_jenjang before update on public.jenjang for each row execute function public.jaga_jenjang();

insert into public.jenjang (nama, urutan, warna)
select * from (values ('TKIT',1,'#b4571e'), ('SD',2,'#5c0e22'), ('SMP',3,'#1f4e79')) v
where not exists (select 1 from public.jenjang);

-- Daftarkan admin (ganti email, lalu jalankan):
-- insert into public.anggota (user_id, role)
-- select id, 'admin' from auth.users where email = 'email-anda@contoh.com';

-- Daftarkan editor satu jenjang:
-- insert into public.anggota (user_id, role, jenjang_id)
-- select u.id, 'editor', j.id from auth.users u, public.jenjang j
-- where u.email = 'editor-sd@contoh.com' and j.nama = 'SD';
