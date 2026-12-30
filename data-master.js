// Data Master: tampil, cari, filter, detail, ubah, hapus
function tampil() {
  const q = $('cariAnggota').value, jk = $('filterJk').value;
  isiTabel('tAnggota', db.anggota
    .filter(a => (!jk || a.jenis_kelamin === jk) && cocok(q, a.id_anggota, a.nama, a.alamat))
    .map(a => [a.id_anggota, aman(a.nama), a.jenis_kelamin, aman(a.alamat), aman(a.no_telepon), a.tanggal_daftar,
      tombol('detail', a.id_anggota, 'Detail') + tombol('ubah', a.id_anggota, 'Ubah', 'primary') + tombol('hapus', a.id_anggota, 'Hapus', 'danger')]));

  isiTabel('tPelatih', db.pelatih.map(p => [p.id_pelatih, aman(p.nama_pelatih), aman(p.no_telepon), aman(p.spesialisasi), tombol('pelatih', p.id_pelatih, 'Detail')]));
  isiTabel('tAlat', db.alat_fitnes.filter(a => cocok($('cariAlat').value, a.nama_alat))
    .map(a => [a.id_alat, aman(a.nama_alat), badge(a.kondisi), a.jumlah, tombol('kondisi', a.id_alat, 'Ganti kondisi')]));
  isiTabel('tPaket', db.paket.map(p => [p.id_paket, aman(p.nama_paket), p.durasi_bulan + ' bulan', rp(angka(p.harga))]));
}

function detail(a) {
  const riwayat = db.pendaftaran.filter(p => p.id_anggota === a.id_anggota)
    .map(p => `<li>${p.id_pendaftaran}: ${aman(paketById(p.id_paket).nama_paket)}, ${p.tanggal_mulai} - ${p.tanggal_selesai} ${badge(statusDaftar(p))}</li>`).join('');
  bukaModal('Detail anggota', rincian({ ID: a.id_anggota, Nama: a.nama, 'Jenis kelamin': a.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan', Alamat: a.alamat, Telepon: a.no_telepon, 'Tanggal daftar': a.tanggal_daftar })
    + `<hr><b>Riwayat paket</b><ul class="mb-0">${riwayat || '<li>Belum ada.</li>'}</ul>`);
}

function ubah(a) {
  bukaModal('Ubah anggota ' + a.id_anggota, `<form id="formUbah" novalidate>
    <label class="form-label" for="uNama">Nama</label><input id="uNama" class="form-control mb-2" maxlength="30" value="${aman(a.nama)}" required>
    <label class="form-label" for="uAlamat">Alamat</label><input id="uAlamat" class="form-control mb-2" maxlength="20" value="${aman(a.alamat)}" required>
    <label class="form-label" for="uTelp">Telepon (5-15 angka)</label><input id="uTelp" class="form-control mb-3" pattern="[0-9]{5,15}" maxlength="15" value="${aman(a.no_telepon)}" required>
    <button class="btn btn-hijau w-100">Simpan perubahan</button></form>`);
  $('formUbah').addEventListener('submit', e => {
    e.preventDefault();
    e.target.classList.add('was-validated');
    if (!e.target.checkValidity() || !$('uNama').value.trim() || !$('uAlamat').value.trim()) return;
    Object.assign(a, { nama: $('uNama').value.trim(), alamat: $('uAlamat').value.trim(), no_telepon: $('uTelp').value });
    simpan(); tampil(); tutupModal();
  });
}

function hapus(a) {
  // Sama seperti foreign key di SQL: anggota yang punya transaksi tidak bisa dihapus
  const dipakai = ['pendaftaran', 'jadwal_latihan'].some(t => db[t].some(x => x.id_anggota === a.id_anggota));
  if (dipakai) return bukaModal('Tidak bisa dihapus', `<p class="mb-0">${aman(a.nama)} masih punya data pendaftaran atau jadwal. Hapus data tersebut di halaman Data Transaksi terlebih dahulu.</p>`);
  if (!confirm(`Hapus anggota ${a.nama}?`)) return;
  db.anggota = db.anggota.filter(x => x !== a);
  simpan(); tampil();
}

document.querySelector('.tab-content').addEventListener('click', e => {
  const { aksi, id } = e.target.dataset;
  if (aksi === 'kondisi') {
    const alat = cariData('alat_fitnes', 'id_alat', id);
    alat.kondisi = alat.kondisi === 'baik' ? 'rusak' : 'baik';
    simpan(); tampil();
  } else if (aksi === 'pelatih') {
    detailPelatih(id);
  } else if (aksi) ({ detail, ubah, hapus })[aksi](anggota(id));
});
['cariAnggota', 'filterJk', 'cariAlat'].forEach(i => $(i).addEventListener('input', tampil));
tampil();
