// Data Transaksi: pendaftaran, pembayaran, jadwal latihan
function tampil() {
  const namaAnggota = id => aman(anggota(id).nama);

  isiTabel('tDaftar', db.pendaftaran
    .filter(p => (!$('filterStatus').value || statusDaftar(p) === $('filterStatus').value) && cocok($('cariDaftar').value, p.id_pendaftaran, anggota(p.id_anggota).nama))
    .map(p => [p.id_pendaftaran, namaAnggota(p.id_anggota), aman(paketById(p.id_paket).nama_paket), p.tanggal_mulai, p.tanggal_selesai, badge(statusDaftar(p)),
      tombol('hapusDaftar', p.id_pendaftaran, 'Hapus', 'danger')]));

  isiTabel('tBayar', db.pembayaran
    .filter(b => (!$('filterBayar').value || b.status_bayar === $('filterBayar').value) && cocok($('cariBayar').value, b.id_pembayaran, anggota(daftarById(b.id_pendaftaran).id_anggota).nama))
    .map(b => [b.id_pembayaran, namaAnggota(daftarById(b.id_pendaftaran).id_anggota), rp(angka(b.jumlah_bayar)), b.tanggal_bayar || '-', aman(b.metode_bayar), badge(b.status_bayar),
      b.status_bayar === 'lunas' ? tombol('struk', b.id_pembayaran, 'Detail') : tombol('lunasi', b.id_pembayaran, 'Lunasi')]));

  isiTabel('tJadwal', db.jadwal_latihan
    .filter(j => cocok($('cariJadwal').value, anggota(j.id_anggota).nama, pelatih(j.id_pelatih).nama_pelatih, j.jenis_latihan))
    .sort((a, b) => keTanggal(a.tanggal) - keTanggal(b.tanggal) || a.jam_mulai.localeCompare(b.jam_mulai))
    .map(j => [j.id_jadwal, j.tanggal, `${j.jam_mulai} - ${j.jam_selesai}`, aman(j.jenis_latihan), namaAnggota(j.id_anggota), aman(pelatih(j.id_pelatih).nama_pelatih),
      tombol('hapusJadwal', j.id_jadwal, 'Hapus', 'danger')]));
}

const aksiTombol = {
  hapusDaftar(id) {
    if (!confirm(`Hapus pendaftaran ${id} beserta data pembayarannya?`)) return;
    db.pembayaran = db.pembayaran.filter(b => b.id_pendaftaran !== id);
    db.pendaftaran = db.pendaftaran.filter(p => p.id_pendaftaran !== id);
  },
  hapusJadwal(id) {
    if (!confirm(`Hapus jadwal ${id}?`)) return;
    db.jadwal_latihan = db.jadwal_latihan.filter(j => j.id_jadwal !== id);
  },
  struk(id) {
    const b = cariData('pembayaran', 'id_pembayaran', id);
    bukaModal('Detail pembayaran', rincian({ ID: b.id_pembayaran, Pendaftaran: b.id_pendaftaran, Anggota: anggota(daftarById(b.id_pendaftaran).id_anggota).nama, Jumlah: rp(angka(b.jumlah_bayar)), Tanggal: b.tanggal_bayar, Metode: b.metode_bayar, Status: b.status_bayar }));
  },
  lunasi(id) {
    bukaModal('Lunasi ' + id, `<label class="form-label" for="metodeLunas">Metode bayar</label>
      <select id="metodeLunas" class="form-select mb-3"><option value="tunai">Tunai</option><option value="transfer">Transfer</option><option value="qris">QRIS</option></select>
      <button type="button" class="btn btn-hijau w-100" id="konfirmasi">Konfirmasi pembayaran</button>`);
    $('konfirmasi').addEventListener('click', () => {
      Object.assign(cariData('pembayaran', 'id_pembayaran', id), { status_bayar: 'lunas', metode_bayar: $('metodeLunas').value, tanggal_bayar: keTeks(hariIni()) });
      simpan(); tampil(); tutupModal();
    });
  }
};

document.querySelector('.tab-content').addEventListener('click', e => {
  const { aksi, id } = e.target.dataset;
  if (!aksi) return;
  aksiTombol[aksi](id);
  simpan(); tampil();
});
['cariDaftar', 'filterStatus', 'cariBayar', 'filterBayar', 'cariJadwal'].forEach(i => $(i).addEventListener('input', tampil));
tampil();
