# Sistem Fitnes

Website tempat fitnes (proyek akhir Desain Web) berdasarkan rancangan basis data `sistem_fitnes`.

## Anggota kelompok
| Nama | NIM | Tanggung jawab |
|---|---|---|
| Farel Nurudin Zaki | 25670084 | Struktur HTML5, navigasi, CSS3, Bootstrap 5, responsif |
| Muhammad Najmuddin | 25670091 | Formulir, fitur JavaScript, pengujian, integrasi |

## Halaman
| File | Isi |
|---|---|
| `index.html` | Beranda: penjelasan, alur, paket, program latihan |
| `data-master.html` | Anggota, pelatih, alat fitnes, paket |
| `transaksi.html` | Pendaftaran, pembayaran, jadwal latihan |
| `laporan.html` | Ringkasan pendapatan, tunggakan, masa aktif |
| `formulir.html` | Daftar member dan tambah jadwal |

## Fitur interaktif
1. Navigasi menu dan tab
2. Form dengan validasi (termasuk cek jadwal bentrok)
3. Tabel data, pencarian, dan filter
4. Detail, ubah, dan hapus anggota; ganti kondisi alat
5. Pelunasan pembayaran
6. Laporan otomatis dan cetak

## Struktur folder
- `css/style.css` : tampilan
- `js/data.js` : dataset, salinan dari SQL
- `js/app.js` : fungsi bersama; file JS lain untuk tiap halaman
- `database/sistem_fitnes.sql` : dataset utama
- `gambar/` : logo dan foto

## Cara menjalankan
1. Ekstrak ZIP, lalu buka `index.html` di browser. Perlu internet untuk Bootstrap dan font (CDN).
2. Opsional: impor `database/sistem_fitnes.sql` lewat phpMyAdmin ke database baru bernama `sistem_fitnes`.

## Catatan simulasi frontend
Website belum terhubung ke database. Data diambil dari `js/data.js` dan perubahan disimpan di
`localStorage` browser. Tombol "Kembalikan data awal" di bagian bawah menghapus perubahan.
