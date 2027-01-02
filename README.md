# Dashboard Konten BASMA

Beranda, kalender konten dan template per jenjang. HTML, CSS dan JavaScript biasa, tanpa build.

## Struktur
| File | Isi |
|---|---|
| `index.html` | Markup halaman |
| `css/style.css` | Semua gaya |
| `js/config.js` | URL dan publishable key Supabase (kalau URL diganti, ubah juga CSP di `index.html`) |
| `js/vendor/supabase.js` | supabase-js 2.45.4, disimpan lokal |
| `js/editor/canvas.js` | State editor, logo, menggambar desain |
| `js/editor/controls.js` | Input, foto, geser/zoom, unduh dan bagikan |
| `js/dashboard/data.js` | Koneksi Supabase, baca/tulis/hapus |
| `js/dashboard/template.js` | Template per jenjang dan simpan otomatis |
| `js/dashboard/views.js` | Beranda, kalender, kelola jenjang, routing |
| `js/dashboard/actions.js` | Dialog konten dan klik/submit |
| `js/dashboard/konten.js`, `css/konten.css` | Modal tambah/edit konten |
| `js/dashboard/auth.js` | Masuk dan keluar |
| `js/sw-register.js` | Daftar service worker |
| `assets/` | Logo |

Script dimuat berurutan dan berbagi scope global, jadi urutan `<script>` di `index.html` jangan diubah. File baru perlu ditambahkan juga ke `SHELL` di `sw.js`.

## Pasang
1. Supabase > **SQL Editor**: jalankan `supabase.sql`.
2. **Authentication > Users > Add user** (centang Auto Confirm).
3. Daftarkan akun itu sebagai admin dengan perintah di bagian bawah `supabase.sql`.
4. Jalankan `momen.sql`, lalu `keamanan.sql` dan `hemat.sql`.
5. **Authentication > Sign In / Providers**: matikan *Allow new users to sign up*.
6. Unggah semua file ke repository GitHub dengan struktur folder yang sama.

## Kecepatan
- Service worker menampilkan file dari cache lalu memperbaruinya di belakang. Setelah deploy, versi baru terlihat saat aplikasi dibuka kedua kali.
- Data terakhir disimpan di browser (dihapus saat keluar) supaya dashboard langsung tampil.

## Hemat free tier Supabase
- `template` (berisi logo) baru diambil saat halaman Template atau Kelola jenjang dibuka.
- Simpan otomatis hanya mengirim kolom `template`, 2 detik setelah berhenti mengetik, dan dilewati bila tidak berubah.
- `.github/workflows/jaga-aktif.yml` memanggil database tiap 2 hari agar proyek tidak di-pause. GitHub mematikan jadwal ini bila repository tidak ada aktivitas 60 hari; aktifkan lagi di tab **Actions**.
