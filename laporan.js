// Laporan: semua angka dihitung dari data terbaru
const total = daftar => daftar.reduce((t, b) => t + angka(b.jumlah_bayar), 0);
const lunas = db.pembayaran.filter(b => b.status_bayar === 'lunas');
const belum = db.pembayaran.filter(b => b.status_bayar !== 'lunas');
const aktif = db.pendaftaran.filter(p => statusDaftar(p) === 'aktif');

$('kartuRingkas').innerHTML = [
  ['Total anggota', db.anggota.length],
  ['Anggota aktif', new Set(aktif.map(p => p.id_anggota)).size],
  ['Pendapatan', rp(total(lunas))],
  ['Belum dibayar', rp(total(belum))]
].map(([a, b]) => `<div class="col-6 col-lg-3"><div class="kartu p-3 h-100"><div>${a}</div><div class="angka">${b}</div></div></div>`).join('');

const batang = (label, nilai, maks, teks) => `<div class="mb-2"><div class="d-flex justify-content-between"><span>${aman(label)}</span><b>${teks}</b></div>
  <div class="progress"><div class="progress-bar" style="width:${maks ? nilai / maks * 100 : 0}%"></div></div></div>`;

$('perPaket').innerHTML = db.paket.map(p => {
  const nilai = total(lunas.filter(b => daftarById(b.id_pendaftaran).id_paket === p.id_paket));
  return batang(p.nama_paket, nilai, total(lunas), rp(nilai));
}).join('');

$('perPelatih').innerHTML = db.pelatih.map(p => {
  const n = db.jadwal_latihan.filter(j => j.id_pelatih === p.id_pelatih).length;
  return batang(`${p.nama_pelatih} (${p.spesialisasi})`, n, db.jadwal_latihan.length, n + ' jadwal');
}).join('');

isiTabel('tTunggak', belum.map(b => {
  const p = daftarById(b.id_pendaftaran);
  return [aman(anggota(p.id_anggota).nama), aman(paketById(p.id_paket).nama_paket), rp(angka(b.jumlah_bayar))];
}));

const sisaHari = p => Math.round((keTanggal(p.tanggal_selesai) - hariIni()) / 86400000);
isiTabel('tHabis', aktif.filter(p => sisaHari(p) <= 14).sort((a, b) => sisaHari(a) - sisaHari(b))
  .map(p => [aman(anggota(p.id_anggota).nama), p.tanggal_selesai, sisaHari(p) + ' hari']));

$('cetak').addEventListener('click', () => print());
