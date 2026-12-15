# E-Portfolio Liyana Majdah Rahma — PPG Calon Guru Informatika

Website statis multi-halaman bertema biru klasik. Setiap menu memiliki file HTML sendiri agar konten dapat diperbarui tanpa mengganggu halaman lain.

## Struktur folder

```text
portfolio_liyana/
├── index.html                 # Beranda
├── profil.html                # Profil
├── perjalanan-ppg.html        # Perjalanan PPG
├── kegiatan-ppl.html          # Kegiatan PPL di SMA Negeri 12 Bandung
├── karya.html                 # Karya dan perangkat pembelajaran
├── dokumentasi.html           # Galeri dokumentasi
├── refleksi.html              # Refleksi
├── kontak.html                # Kontak
└── assets/
    ├── css/style.css          # Seluruh desain dan responsive layout
    ├── js/main.js             # Tema, menu mobile, tahun copyright, tombol ke atas
    ├── images/                # Foto profil dan dokumentasi
    ├── logo.svg               # Logo website
    └── favicon.svg            # Favicon browser
```

## Menjalankan website

1. Ekstrak folder project.
2. Buka folder `portfolio_liyana` menggunakan Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi **Live Server** (klik kanan → Open with Live Server).
4. Navigasi menu akan membuka file HTML masing-masing.

Jangan hanya menguji melalui `file://` bila browser membatasi fitur tertentu; Live Server lebih disarankan.

## Cara memperbarui konten

| Bagian | File yang diedit |
|---|---|
| Beranda | `index.html` |
| Profil | `profil.html` |
| Perjalanan PPG | `perjalanan-ppg.html` |
| Kegiatan PPL | `kegiatan-ppl.html` |
| Karya/perangkat ajar | `karya.html` |
| Dokumentasi | `dokumentasi.html` |
| Refleksi | `refleksi.html` |
| Kontak | `kontak.html` |
| Warna, ukuran, responsif | `assets/css/style.css` |
| Tema, menu mobile, tombol kembali ke atas, copyright | `assets/js/main.js` |
| Logo | `assets/logo.svg` |
| Favicon | `assets/favicon.svg` |

## Menambahkan foto pribadi

1. Simpan foto di `assets/images/`, misalnya `foto-profil.jpg`.
2. Pada halaman yang sesuai, tambahkan atau ganti elemen gambar:

```html
<img src="assets/images/foto-profil.jpg" alt="Foto Liyana Majdah Rahma">
```

3. Untuk foto profil atau galeri, sesuaikan kelas CSS gambar agar menggunakan `object-fit: cover` dan posisi crop yang sesuai.

## Menambahkan dokumen atau karya

Letakkan dokumen di folder baru seperti `assets/documents/`, atau gunakan tautan Google Drive/GitHub yang pengaturannya memang dapat diakses publik. Lalu ubah tombol/kartu pada `karya.html`.

## Fitur yang sudah disiapkan

- Menu per halaman HTML.
- Satu file CSS bersama untuk menjaga desain konsisten.
- Satu file JavaScript bersama untuk mengelola fitur global.
- Light mode/dark mode dengan preferensi tema tersimpan di browser dan dipakai lintas halaman.
- Navigasi mobile.
- Tombol kembali ke atas.
- Copyright otomatis mengikuti tahun perangkat pengunjung.
- Layout responsif untuk desktop, tablet, dan ponsel.
- Logo dan favicon SVG.

## Publikasi online

Project dapat diunggah ke GitHub Pages atau layanan static hosting lain. Pertahankan struktur folder dan nama file agar seluruh tautan CSS, JavaScript, logo, favicon, dan foto tetap berfungsi.

> Catatan: Konten riwayat pendidikan, pengalaman, email, foto, dan bukti kegiatan yang belum diberikan masih berupa contoh/placeholder. Pastikan diisi dengan data Liyana yang benar sebelum dipublikasikan.
