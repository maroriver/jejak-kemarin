# Jejak Kemarin

Game kunang-kunang sederhana yang bisa dimainkan offline. Setiap gerakanmu akan kembali sebagai bayangan.

Dikembangkan oleh **Jarot Budiasto**.

## Memasang di GitHub Pages

1. Buat repositori baru bernama `jejak-kemarin` dan pilih **Public**.
2. Pilih **uploading an existing file**, lalu seret semua berkas di folder ini (berkasnya, bukan foldernya). Tekan **Commit changes**.
3. Buka **Settings > Pages**. Pada **Branch**, pilih `main` dan `/ (root)`, lalu tekan **Save**.
4. Tunggu beberapa menit. Game tersedia di `https://NAMA-AKUN.github.io/jejak-kemarin/`.

## Gambar pratinjau di WhatsApp

Di `index.html`, ganti `NAMA-AKUN` pada baris `og:image` dengan nama akun GitHub Anda. Jika nama repositorinya bukan `jejak-kemarin`, sesuaikan juga bagian itu. Tanpa langkah ini game tetap berjalan, hanya gambar pratinjaunya yang tidak muncul.

## Memperbarui game

Unggah `index.html` yang baru ke repositori yang sama. Pemain mendapat versi baru setelah game dibuka dalam keadaan daring, lalu dibuka sekali lagi.

## Isi

| Berkas | Fungsi |
|---|---|
| `index.html` | Seluruh game. Kesulitan diatur di bagian `ATUR`. |
| `sw.js` | Menyimpan game di HP agar bisa dimainkan offline |
| `manifest.webmanifest` | Nama, ikon, dan warna saat dipasang |
| `ikon-*.png` | Ikon aplikasi |
| `layar-*.png` | Tangkapan layar pada jendela pemasangan |
| `pratinjau.jpg` | Gambar pratinjau tautan |
