# Titip Kue

Aplikasi pencatat kue titipan di toko. Frontend statis (GitHub Pages), database Google Sheets lewat Google Apps Script.

## Pasang backend (Google Sheets + Apps Script)
1. Buat Google Spreadsheet baru, lalu **Extensions > Apps Script**.
2. Salin isi `apps-script/Code.gs` ke editor, simpan, pilih fungsi `setup`, klik **Run** (beri izin); setelah itu menu **Titip Kue** juga bisa dipakai. Sheet Toko, Titipan, Setoran akan dibuat.
3. Muat ulang halaman spreadsheet, lalu pilih menu **Titip Kue > Atur kata sandi** dan ketik kata sandi Anda di kotak yang muncul. (Cara lain: **Project Settings > Script properties**, tambah `APP_PASSWORD`.)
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

## Alarm jam tutup toko
Isi **Jam tutup toko** dan **Ingatkan sebelum tutup (menit)** di tab Toko (Ubah toko).
- **Di aplikasi:** saat aplikasi terbuka, muncul kotak pengingat di Beranda dan (jika notifikasi diaktifkan lewat tombol Aktifkan) notifikasi berbunyi, selama toko itu belum dicatat hasilnya.
- **Google Calendar (bunyi walau aplikasi tertutup):** tempel `Code.gs` terbaru, muat ulang spreadsheet, pilih **Titip Kue > Aktifkan alarm Google Calendar** dan beri izin Kalender. Lalu **Deploy > Manage deployments > Edit > New version** agar kode terbaru aktif. Pastikan zona waktu proyek Apps Script sesuai (Asia/Makassar untuk WITA). Untuk mematikan: **Titip Kue > Matikan alarm Google Calendar**.

## Grafik dan riwayat penjualan
Tab **Grafik** punya dua bagian: **Grafik** (kue terjual per hari, uang diterima, toko terlaris; pilihan 7 atau 30 hari) dan **Riwayat** (catatan terjual, pembayaran, dan titipan, bisa disaring).
- Tanggal dan jam penjualan tersimpan di sheet **Jual** (dibuat otomatis) setiap kali memakai **Catat terjual**. Penjualan sebelum fitur ini aktif tidak punya tanggal, jadi tidak muncul di grafik dan riwayat.
- Setelah mengganti `Code.gs`, buat deployment versi baru: **Deploy > Manage deployments > Edit > New version**.

## Alur harian (versi ini)
1. **Daftar kue** (tab Kue): isi nama kue, harga jual, harga titip, dan modal (boleh kosong) sekali saja. Persen komisi toko dihitung otomatis dari dua harga itu.
2. **Titip Kue Baru** (atau **Titip lagi** di titipan sebelumnya): pilih kue, harga terisi sendiri.
3. Setelah toko tutup, tekan **Catat hasil** dan isi berapa yang terjual. Sisanya otomatis dicatat dibawa pulang dan titipan menjadi **Selesai**.
4. **Rekap**: uang dari toko = terjual x harga titip, dengan status Lunas / Kurang / Belum dibayar per tanggal (pembayaran menutup tanggal terlama lebih dulu). Tombol **Kirim ke WhatsApp** membuat pesan tagihan. Isi No. HP toko agar langsung terbuka ke nomor toko.
5. **Laporan**: grafik, riwayat, dan untung bersih (jika modal diisi).

Tanpa sinyal, catatan disimpan di HP dan dikirim otomatis saat sinyal kembali. Menghapus titipan yang sudah ada hasilnya meminta Anda mengetik HAPUS.

## Memasang pembaruan
1. Ganti isi `Code.gs` di Apps Script, simpan.
2. **Deploy > Manage deployments > Edit > New version > Deploy**.
3. Ganti `index.html`, `sw.js`, `manifest.webmanifest`, dan ikon di GitHub.
4. Buka aplikasi satu kali. Kolom baru (status, pulang, modal) dan sheet **Kue** dibuat otomatis; data lama tetap aman.
