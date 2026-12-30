# Jejak Kemarin

Game kunang-kunang yang bisa dimainkan offline. Setiap gerakanmu akan kembali sebagai bayangan yang harus kamu hindari.

**[Mainkan sekarang](https://maroriver.github.io/jejak-kemarin/)** di Android, iPhone, atau laptop. Tidak perlu akun.

![Kunang-kunang hijau terbang meninggalkan jejak bayangan jingga, ungu, dan biru](pratinjau.jpg)

## Cara bermain

1. Geser jari di mana saja untuk terbang.
2. Ambil lima cahaya untuk menyelesaikan ronde.
3. Di ronde berikutnya, semua gerakanmu tadi diulang oleh sebuah bayangan. Jangan sampai tersentuh.
4. Jangan terlalu lama diam. Lingkaran di sekelilingmu adalah sisa cahaya, dan permainan selesai jika habis.

Titik-titik di depan bayangan menunjukkan arah terbangnya.

| Tindakan | Layar sentuh | Papan ketik |
|---|---|---|
| Terbang | Geser jari | Tombol panah atau WASD |
| Waktu Lambat | Ketuk sekali | Spasi |
| Jeda | Tombol jeda | P atau Esc |

Saat pertama bermain, ada latihan singkat tiga langkah yang bisa dilewati. Latihan ini bisa diulang lewat **Cara main** di menu.

## Arena

| Arena | Ciri khas |
|---|---|
| **Padang Ilalang** | Arena terbuka, cocok untuk mulai |
| **Savana Musamus** | Tiga musamus, gundukan rumah rayap khas Merauke, menghalangi jalan. Letaknya berubah setiap permainan. |
| **Rawa Biru** | Kabut menutupi bayangan. Mengambil cahaya akan menyibaknya sebentar. |

Dua arena terakhir terinspirasi dari alam Taman Nasional Wasur di Merauke, Papua Selatan. Setiap arena punya rekor sendiri.

## Fitur

- **Tantang teman:** kirim tautan berisi jejakmu. Temanmu bermain di arena dan dengan susunan cahaya yang sama dan harus menghindari bayanganmu.
- **Waktu Lambat:** tiga kali "Nyaris!" mengisi kemampuan untuk memperlambat semua bayangan.
- **Cahaya biru:** muncul sebentar mulai ronde 4 dan melepaskan bayangan tertua.
- **Rantai:** ambil cahaya berturut-turut dengan cepat untuk melipatgandakan poin hingga ×5.
- **Tantangan hari ini:** susunan cahaya yang sama untuk semua pemain pada tanggal yang sama, dengan arena yang berganti setiap hari.
- **Gambar jejak:** bagikan semua jejakmu sebagai poster berisi skor.
- **Misi:** 12 misi yang membuka tiga ekor kunang-kunang: Pita, Percik, dan Cenderawasih.
- **Warna kunang-kunang:** tiga warna tambahan terbuka di ronde 5, 8, dan 12.

<p>
  <img src="layar-1.jpg" width="230" alt="Arena Savana Musamus saat senja, dengan tiga musamus dan siluet walabi">
  <img src="layar-3.jpg" width="230" alt="Arena Rawa Biru yang berkabut, dengan teratai dan burung undan">
  <img src="layar-2.jpg" width="230" alt="Menu utama dengan pilihan arena">
</p>

## Memasang di HP

Buka tautan game sekali saat ada internet. Setelah itu game bisa dimainkan offline.

- **Android:** ketuk **Pasang** di menu game.
- **iPhone:** di Safari, ketuk **Bagikan**, lalu **Tambah ke Layar Utama**.

Skor, misi, dan warna yang terbuka hanya disimpan di perangkat pemain. Game ini tidak mengumpulkan data. Tautan tantangan berisi nama panggilan, skor, dan jejak gerakan, dan hanya dikirim jika pemain membagikannya.

## Untuk pengembang

Game dibuat dengan HTML, CSS, dan JavaScript tanpa pustaka tambahan dan tanpa proses build. Tantangan antarteman juga tidak memerlukan server, karena semua datanya ada di dalam tautan. Untuk mencobanya di komputer, jalankan perintah ini di folder repositori:

```
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

| Berkas | Fungsi |
|---|---|
| `index.html` | Seluruh game. Tingkat kesulitan diatur di bagian `ATUR`. |
| `sw.js` | Menyimpan game agar bisa dimainkan offline |
| `manifest.webmanifest` | Nama, ikon, dan warna saat dipasang |
| `ikon-*.png`, `layar-*.jpg`, `pratinjau.jpg` | Ikon, tangkapan layar, dan gambar pratinjau tautan |

**Menerbitkan:** buka **Settings > Pages**, pilih cabang `main` dan folder `/ (root)`, lalu simpan. Jika memakai akun atau nama repositori lain, sesuaikan alamat di `index.html` pada baris `og:image` dan `ALAMAT`.

**Memperbarui:** unggah `index.html` yang baru. Pemain mendapat versi baru setelah membuka game dua kali saat ada internet.

## Pengembang

Dikembangkan oleh **Jarot Budiasto**.
