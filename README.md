# Template Medsos BASMA

Web app untuk membuat gambar media sosial dari foto. Satu file HTML, tanpa build.

## Online dengan GitHub Pages
1. Buat repository baru (mis. `template-basma`), pilih **Public**.
2. **Add file > Upload files**, unggah `index.html` dan `README.md`, lalu **Commit changes**.
3. **Settings > Pages**. Source: **Deploy from a branch**, Branch: **main**, folder **/ (root)**, **Save**.
4. Tunggu beberapa menit. Alamatnya `https://USERNAME.github.io/template-basma/`.

## Catatan
- Foto diproses di browser, tidak dikirim ke server.
- Logo BASMA tertanam di `index.html`, jadi ikut publik bila repository publik.
- Font diambil dari Google Fonts, jadi butuh internet.

## Sambungkan Supabase
1. **SQL Editor**: jalankan isi `supabase.sql`.
2. **Authentication > Users > Add user**: buat akun admin (centang Auto Confirm).
3. **SQL Editor**: jalankan perintah `insert` di bagian bawah `supabase.sql` dengan email admin.
4. Isi `SUPABASE_URL` dan `SUPABASE_KEY` (anon/publishable) di `index.html`, lalu unggah ulang.

Template yang disimpan (teks, warna, logo) bisa dibaca publik. Hanya admin yang bisa mengubahnya. Foto tidak disimpan.
