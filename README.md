# Dashboard Konten BASMA

Beranda, kalender konten dan template per jenjang. HTML, CSS dan JavaScript biasa, tanpa build.

## Struktur
| File | Isi |
|---|---|
| `index.html` | Markup halaman |
| `css/style.css` | Semua gaya |
| `js/config.js` | URL dan publishable key Supabase |
| `js/editor/canvas.js` | State editor, logo, menggambar desain |
| `js/editor/controls.js` | Input, foto, geser/zoom, unduh dan bagikan |
| `js/dashboard/data.js` | Koneksi Supabase, baca/tulis/hapus |
| `js/dashboard/template.js` | Template per jenjang dan simpan otomatis |
| `js/dashboard/views.js` | Beranda, kalender, kelola jenjang, routing |
| `js/dashboard/actions.js` | Dialog konten dan klik/submit |
| `js/dashboard/konten.js`, `css/konten.css` | Modal tambah/edit konten |
| `js/sidebar.js`, `css/sidebar.css` | Sidebar ciut/lebar |
| `js/dashboard/auth.js` | Masuk dan keluar |
| `js/sw-register.js` | Daftar service worker |
| `assets/` | Logo |

Script dimuat berurutan dan berbagi scope global, jadi urutan `<script>` di `index.html` jangan diubah. File baru perlu ditambahkan juga ke `SHELL` di `sw.js`.

## Pasang
1. Supabase > **SQL Editor**: jalankan `supabase.sql`.
2. **Authentication > Users > Add user** (centang Auto Confirm).
3. Daftarkan akun itu sebagai admin dengan perintah di bagian bawah `supabase.sql`.
4. Unggah semua file ke repository GitHub dengan struktur folder yang sama.
