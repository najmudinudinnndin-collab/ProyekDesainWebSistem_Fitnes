// Salinan isi database/sistem_fitnes.sql (dataset utama website).
// Jika data di SQL diubah, ubah juga di file ini.
const DATA_AWAL = {
  alat_fitnes: [
    {"id_alat": "AL01", "nama_alat": "treadmill", "kondisi": "baik", "jumlah": "5"},
    {"id_alat": "AL02", "nama_alat": "dumbbell", "kondisi": "baik", "jumlah": "20"},
    {"id_alat": "AL03", "nama_alat": "barbel", "kondisi": "baik", "jumlah": "6"},
    {"id_alat": "AL04", "nama_alat": "bench", "kondisi": "baik", "jumlah": "4"},
    {"id_alat": "AL05", "nama_alat": "matras", "kondisi": "baik", "jumlah": "15"},
    {"id_alat": "AL06", "nama_alat": "sepeda", "kondisi": "rusak", "jumlah": "1"}
  ],
  anggota: [
    {"id_anggota": "M01", "nama": "Farel", "jenis_kelamin": "L", "alamat": "Demak", "no_telepon": "01234", "tanggal_daftar": "01/10/2026"},
    {"id_anggota": "M02", "nama": "Udin", "jenis_kelamin": "L", "alamat": "Demak", "no_telepon": "05432", "tanggal_daftar": "02/10/2026"},
    {"id_anggota": "M03", "nama": "Siti Aminah", "jenis_kelamin": "P", "alamat": "Semarang", "no_telepon": "081234567803", "tanggal_daftar": "05/10/2026"},
    {"id_anggota": "M04", "nama": "Budi Santoso", "jenis_kelamin": "L", "alamat": "Demak", "no_telepon": "081234567804", "tanggal_daftar": "12/10/2026"},
    {"id_anggota": "M05", "nama": "Dewi Lestari", "jenis_kelamin": "P", "alamat": "Kudus", "no_telepon": "081234567805", "tanggal_daftar": "20/10/2026"},
    {"id_anggota": "M06", "nama": "Rizky Pratama", "jenis_kelamin": "L", "alamat": "Semarang", "no_telepon": "081234567806", "tanggal_daftar": "03/11/2026"},
    {"id_anggota": "M07", "nama": "Nur Halimah", "jenis_kelamin": "P", "alamat": "Demak", "no_telepon": "081234567807", "tanggal_daftar": "15/11/2026"},
    {"id_anggota": "M08", "nama": "Agus Setiawan", "jenis_kelamin": "L", "alamat": "Jepara", "no_telepon": "081234567808", "tanggal_daftar": "28/11/2026"},
    {"id_anggota": "M09", "nama": "Putri Ayu", "jenis_kelamin": "P", "alamat": "Semarang", "no_telepon": "081234567809", "tanggal_daftar": "02/12/2026"},
    {"id_anggota": "M10", "nama": "Fajar Nugroho", "jenis_kelamin": "L", "alamat": "Demak", "no_telepon": "081234567810", "tanggal_daftar": "10/12/2026"}
  ],
  jadwal_latihan: [
    {"id_jadwal": "J01", "tanggal": "02/10/2026", "jam_mulai": "09.00", "jam_selesai": "10.30", "jenis_latihan": "kardio", "id_anggota": "M01", "id_pelatih": "PL01"},
    {"id_jadwal": "J02", "tanggal": "01/10/2026", "jam_mulai": "08.00", "jam_selesai": "09.30", "jenis_latihan": "angkat beban", "id_anggota": "M02", "id_pelatih": "PL02"},
    {"id_jadwal": "J03", "tanggal": "21/12/2026", "jam_mulai": "16.00", "jam_selesai": "17.30", "jenis_latihan": "kardio", "id_anggota": "M04", "id_pelatih": "PL01"},
    {"id_jadwal": "J04", "tanggal": "22/12/2026", "jam_mulai": "09.00", "jam_selesai": "10.30", "jenis_latihan": "angkat beban", "id_anggota": "M07", "id_pelatih": "PL02"},
    {"id_jadwal": "J05", "tanggal": "26/12/2026", "jam_mulai": "08.00", "jam_selesai": "09.30", "jenis_latihan": "kardio", "id_anggota": "M08", "id_pelatih": "PL01"},
    {"id_jadwal": "J06", "tanggal": "27/12/2026", "jam_mulai": "10.00", "jam_selesai": "11.30", "jenis_latihan": "angkat beban", "id_anggota": "M09", "id_pelatih": "PL02"},
    {"id_jadwal": "J07", "tanggal": "28/12/2026", "jam_mulai": "16.00", "jam_selesai": "17.30", "jenis_latihan": "kardio", "id_anggota": "M10", "id_pelatih": "PL01"},
    {"id_jadwal": "J08", "tanggal": "29/12/2026", "jam_mulai": "09.00", "jam_selesai": "10.30", "jenis_latihan": "angkat beban", "id_anggota": "M04", "id_pelatih": "PL02"}
  ],
  paket: [
    {"id_paket": "Pk01", "nama_paket": "Bulanan", "durasi_bulan": "1", "harga": "150.000"},
    {"id_paket": "Pk02", "nama_paket": "Tahunan", "durasi_bulan": "12", "harga": "1.500.000"}
  ],
  pelatih: [
    {"id_pelatih": "PL01", "nama_pelatih": "Andi", "no_telepon": "08213", "spesialisasi": "kardio"},
    {"id_pelatih": "PL02", "nama_pelatih": "Maikel", "no_telepon": "08223", "spesialisasi": "angkat beban"}
  ],
  pembayaran: [
    {"id_pembayaran": "BY01", "tanggal_bayar": "02/10/2026", "jumlah_bayar": "150.000", "metode_bayar": "transfer", "status_bayar": "lunas", "id_pendaftaran": "RE-01"},
    {"id_pembayaran": "BY02", "tanggal_bayar": "01/10/2026", "jumlah_bayar": "1.500.000", "metode_bayar": "tunai", "status_bayar": "lunas", "id_pendaftaran": "RE-03"},
    {"id_pembayaran": "BY03", "tanggal_bayar": "01/10/2026", "jumlah_bayar": "150.000", "metode_bayar": "tunai", "status_bayar": "lunas", "id_pendaftaran": "RE-02"},
    {"id_pembayaran": "BY04", "tanggal_bayar": "05/10/2026", "jumlah_bayar": "150.000", "metode_bayar": "tunai", "status_bayar": "lunas", "id_pendaftaran": "RE-04"},
    {"id_pembayaran": "BY05", "tanggal_bayar": "12/10/2026", "jumlah_bayar": "1.500.000", "metode_bayar": "transfer", "status_bayar": "lunas", "id_pendaftaran": "RE-05"},
    {"id_pembayaran": "BY06", "tanggal_bayar": "20/10/2026", "jumlah_bayar": "150.000", "metode_bayar": "qris", "status_bayar": "lunas", "id_pendaftaran": "RE-06"},
    {"id_pembayaran": "BY07", "tanggal_bayar": "03/11/2026", "jumlah_bayar": "150.000", "metode_bayar": "tunai", "status_bayar": "lunas", "id_pendaftaran": "RE-07"},
    {"id_pembayaran": "BY08", "tanggal_bayar": "15/11/2026", "jumlah_bayar": "1.500.000", "metode_bayar": "transfer", "status_bayar": "lunas", "id_pendaftaran": "RE-08"},
    {"id_pembayaran": "BY09", "tanggal_bayar": "28/11/2026", "jumlah_bayar": "150.000", "metode_bayar": "qris", "status_bayar": "lunas", "id_pendaftaran": "RE-09"},
    {"id_pembayaran": "BY10", "tanggal_bayar": null, "jumlah_bayar": "150.000", "metode_bayar": null, "status_bayar": "belum", "id_pendaftaran": "RE-10"},
    {"id_pembayaran": "BY11", "tanggal_bayar": "10/12/2026", "jumlah_bayar": "150.000", "metode_bayar": "transfer", "status_bayar": "lunas", "id_pendaftaran": "RE-11"}
  ],
  pendaftaran: [
    {"id_pendaftaran": "RE-01", "tanggal_mulai": "02/10/2026", "tanggal_selesai": "02/11/2026", "status": "aktif", "id_anggota": "M01", "id_paket": "Pk01"},
    {"id_pendaftaran": "RE-02", "tanggal_mulai": "01/10/2026", "tanggal_selesai": "01/11/2026", "status": "aktif", "id_anggota": "M02", "id_paket": "Pk01"},
    {"id_pendaftaran": "RE-03", "tanggal_mulai": "03/10/2026", "tanggal_selesai": "03/10/2027", "status": "aktif", "id_anggota": "M02", "id_paket": "Pk02"},
    {"id_pendaftaran": "RE-04", "tanggal_mulai": "05/10/2026", "tanggal_selesai": "05/11/2026", "status": "selesai", "id_anggota": "M03", "id_paket": "Pk01"},
    {"id_pendaftaran": "RE-05", "tanggal_mulai": "12/10/2026", "tanggal_selesai": "12/10/2027", "status": "aktif", "id_anggota": "M04", "id_paket": "Pk02"},
    {"id_pendaftaran": "RE-06", "tanggal_mulai": "20/10/2026", "tanggal_selesai": "20/11/2026", "status": "selesai", "id_anggota": "M05", "id_paket": "Pk01"},
    {"id_pendaftaran": "RE-07", "tanggal_mulai": "03/11/2026", "tanggal_selesai": "03/12/2026", "status": "selesai", "id_anggota": "M06", "id_paket": "Pk01"},
    {"id_pendaftaran": "RE-08", "tanggal_mulai": "15/11/2026", "tanggal_selesai": "15/11/2027", "status": "aktif", "id_anggota": "M07", "id_paket": "Pk02"},
    {"id_pendaftaran": "RE-09", "tanggal_mulai": "28/11/2026", "tanggal_selesai": "28/12/2026", "status": "aktif", "id_anggota": "M08", "id_paket": "Pk01"},
    {"id_pendaftaran": "RE-10", "tanggal_mulai": "02/12/2026", "tanggal_selesai": "02/01/2027", "status": "aktif", "id_anggota": "M09", "id_paket": "Pk01"},
    {"id_pendaftaran": "RE-11", "tanggal_mulai": "10/12/2026", "tanggal_selesai": "10/01/2027", "status": "aktif", "id_anggota": "M10", "id_paket": "Pk01"}
  ]
};
