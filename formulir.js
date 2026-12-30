// Formulir pendaftaran member dan jadwal latihan
const opsi = (id, daftar) => daftar.forEach(([teks, nilai]) => $(id).add(new Option(teks, nilai)));

opsi('paket', db.paket.map(p => [`${p.nama_paket} (${rp(angka(p.harga))})`, p.id_paket]));
const hitungTotal = () => $('total').value = rp(angka(paketById($('paket').value).harga));
$('paket').addEventListener('change', hitungTotal);
$('paket').value = new URLSearchParams(location.search).get('paket') || '';
if ($('paket').selectedIndex < 0) $('paket').value = '';
hitungTotal();
$('mulai').min = $('jTanggal').min = isoHariIni();

function isiPilihanJadwal() {
  $('jAnggota').length = 0;
  $('jPelatih').length = 0;
  const aktif = db.anggota.filter(a => db.pendaftaran.some(p => p.id_anggota === a.id_anggota && statusDaftar(p) !== 'selesai'));
  opsi('jAnggota', [['Pilih anggota', ''], ...aktif.map(a => [`${a.id_anggota} - ${a.nama}`, a.id_anggota])]);
  opsi('jPelatih', [['Pilih pelatih', ''], ...db.pelatih.map(p => [`${p.nama_pelatih} (${p.spesialisasi})`, p.id_pelatih])]);
}
isiPilihanJadwal();

// Input yang hanya berisi spasi dianggap kosong
function valid(form) {
  form.querySelectorAll('input:not([type=checkbox]):not([readonly])').forEach(i => i.value = i.value.trim());
  form.classList.add('was-validated');
  return form.checkValidity();
}
function selesaiKirim(form, id, pesan, jenis = 'success') {
  $(id).textContent = pesan;
  $(id).className = `alert alert-${jenis} mb-0`;
}

// Tambah bulan tanpa melewati akhir bulan (31/01 + 1 bulan = 28/02)
function tambahBulan(tgl, n) {
  const d = new Date(tgl.getFullYear(), tgl.getMonth() + n, 1);
  d.setDate(Math.min(tgl.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
  return d;
}

$('formDaftar').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  $('hasilDaftar').classList.add('d-none');
  if (!valid(form)) return;

  const paket = paketById($('paket').value);
  const mulai = dariInput($('mulai').value);
  const metode = $('metode').value || null;
  // Nomor telepon yang sama = anggota lama (perpanjangan)
  let a = db.anggota.find(x => x.no_telepon === $('telp').value);
  if (a && a.nama.toLowerCase() !== $('nama').value.toLowerCase())
    return selesaiKirim(form, 'hasilDaftar', `Nomor telepon sudah dipakai oleh ${a.nama}.`, 'danger');
  if (!a) {
    a = { id_anggota: idBaru('anggota', 'id_anggota', 'M'), nama: $('nama').value, jenis_kelamin: $('jk').value, alamat: $('alamat').value, no_telepon: $('telp').value, tanggal_daftar: keTeks(hariIni()) };
    db.anggota.push(a);
  }
  const selesai = keTeks(tambahBulan(keTanggal(mulai), Number(paket.durasi_bulan)));
  const daftar = { id_pendaftaran: idBaru('pendaftaran', 'id_pendaftaran', 'RE-'), tanggal_mulai: mulai, tanggal_selesai: selesai, status: 'aktif', id_anggota: a.id_anggota, id_paket: paket.id_paket };
  db.pendaftaran.push(daftar);
  db.pembayaran.push({ id_pembayaran: idBaru('pembayaran', 'id_pembayaran', 'BY'), tanggal_bayar: metode ? keTeks(hariIni()) : null, jumlah_bayar: paket.harga, metode_bayar: metode, status_bayar: metode ? 'lunas' : 'belum', id_pendaftaran: daftar.id_pendaftaran });
  simpan();
  isiPilihanJadwal();
  form.reset();
  form.classList.remove('was-validated');
  selesaiKirim(form, 'hasilDaftar', `Pendaftaran berhasil. ${a.nama} (${a.id_anggota}), paket ${paket.nama_paket} sampai ${selesai}, total ${rp(angka(paket.harga))}, ${metode ? 'lunas' : 'belum dibayar'}.`);
});

$('formJadwal').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  $('hasilJadwal').classList.add('d-none');
  $('jSelesai').setCustomValidity($('jSelesai').value > $('jMulai').value ? '' : 'salah');
  if (!valid(form)) return;

  const tanggal = dariInput($('jTanggal').value);
  const mulai = $('jMulai').value.replace(':', '.'), selesai = $('jSelesai').value.replace(':', '.');
  const idA = $('jAnggota').value, idP = $('jPelatih').value;
  if (!db.pendaftaran.some(p => p.id_anggota === idA && keTanggal(p.tanggal_mulai) <= keTanggal(tanggal) && keTanggal(tanggal) <= keTanggal(p.tanggal_selesai)))
    return selesaiKirim(form, 'hasilJadwal', 'Paket anggota tidak aktif pada tanggal tersebut.', 'danger');
  const bentrok = db.jadwal_latihan.some(j => j.tanggal === tanggal && (j.id_pelatih === idP || j.id_anggota === idA) && mulai < j.jam_selesai && selesai > j.jam_mulai);
  if (bentrok) return selesaiKirim(form, 'hasilJadwal', 'Jadwal bentrok dengan jadwal pelatih atau anggota.', 'danger');

  db.jadwal_latihan.push({ id_jadwal: idBaru('jadwal_latihan', 'id_jadwal', 'J'), tanggal, jam_mulai: mulai, jam_selesai: selesai, jenis_latihan: pelatih(idP).spesialisasi, id_anggota: idA, id_pelatih: idP });
  simpan();
  form.reset();
  form.classList.remove('was-validated');
  selesaiKirim(form, 'hasilJadwal', `Jadwal ${tanggal} pukul ${mulai} - ${selesai} tersimpan.`);
});

// formulir.html#jadwal langsung membuka tab jadwal
if (location.hash === '#jadwal') bootstrap.Tab.getOrCreateInstance($('tab-jadwal')).show();
