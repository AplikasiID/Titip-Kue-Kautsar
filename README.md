# Titip Kue

Aplikasi pencatat kue titipan di toko. Frontend statis (GitHub Pages), database Google Sheets lewat Google Apps Script.

## Pasang backend (Google Sheets + Apps Script)
1. Buat Google Spreadsheet baru, lalu **Extensions > Apps Script**.
2. Salin isi `apps-script/Code.gs` ke editor, simpan, pilih fungsi `setup`, klik **Run** (beri izin). Sheet Toko, Titipan, Setoran akan dibuat.
3. **Project Settings > Script properties > Add**: nama `APP_PASSWORD`, isi kata sandi login Anda.
4. **Deploy > New deployment > Web app**: Execute as **Me**, Who has access **Anyone**. Salin URL yang berakhiran `/exec`.

## Pasang frontend (GitHub Pages)
1. Buka `index.html`, ganti `PASTE_URL_WEB_APP_DISINI` dengan URL `/exec` tadi.
2. Push repo ini ke GitHub, lalu **Settings > Pages > Deploy from a branch > main / root**.
3. Buka alamat GitHub Pages Anda dan masuk dengan kata sandi tadi.

Setelah mengubah `Code.gs`, buat deployment versi baru agar perubahan aktif.

## Catatan keamanan
- Kata sandi disimpan di Script Properties, bukan di kode. Sesi login berlaku 6 jam.
- URL web app bersifat publik, tetapi semua data hanya bisa diakses dengan token hasil login.
- Jangan commit URL ke repo publik jika ingin lebih tertutup; gunakan repo privat (Pages privat butuh paket berbayar).

## Pasang di HP (PWA)
Aplikasi ini bisa dipasang seperti aplikasi biasa dari alamat GitHub Pages (harus `https`).
- **Android (Chrome):** buka alamatnya, ketuk menu titik tiga, pilih **Instal aplikasi** atau **Tambahkan ke layar utama**.
- **iPhone (Safari):** buka alamatnya, ketuk tombol **Bagikan**, pilih **Tambah ke Layar Utama**.

Setelah dipasang, aplikasi terbuka layar penuh dengan ikon sendiri. Data tetap butuh internet karena tersimpan di Google Sheets. Jika Anda mengubah file aplikasi, naikkan nomor versi `V` di `sw.js` agar HP mengambil versi terbaru.
