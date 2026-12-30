// Ringkasan, paket, dan program latihan di Beranda
const jumlahAlat = db.alat_fitnes.reduce((t, a) => t + Number(a.jumlah), 0);
$('ringkas').innerHTML = [
  [`${db.anggota.length} anggota`, 'Terdaftar'],
  [`${db.pelatih.length} pelatih`, db.pelatih.map(p => aman(p.nama_pelatih)).join(' dan ')],
  [`${jumlahAlat} alat`, `${db.alat_fitnes.length} jenis alat`]
].map(([a, b]) => `<div class="col-6 col-lg-4"><div class="kotak h-100"><b>${a}</b><br>${b}</div></div>`).join('');

const foto = (nama, alt) => `<div class="foto"><img src="gambar/${nama}.jpg" alt="${alt}" onerror="this.remove()"></div>`;

$('daftarPaket').innerHTML = db.paket.map(p => `<div class="col-md-4"><div class="kartu h-100">
  ${foto('paket', 'Paket ' + aman(p.nama_paket))}
  <div class="p-3"><h3 class="fs-5">${aman(p.nama_paket)}</h3><p>Akses alat fitnes selama ${p.durasi_bulan} bulan.</p>
  <div class="d-flex justify-content-between align-items-center"><b>${rp(angka(p.harga))}</b>${tombol('detail', p.id_paket, 'Detail')}</div></div></div></div>`).join('');

$('daftarPaket').addEventListener('click', e => {
  const id = e.target.dataset.id;
  if (!id) return;
  const p = paketById(id);
  bukaModal('Paket ' + p.nama_paket, rincian({ 'ID paket': p.id_paket, Durasi: p.durasi_bulan + ' bulan', Harga: rp(angka(p.harga)) })
    + `<a class="btn btn-hijau w-100 mt-3" href="formulir.html?paket=${p.id_paket}">Pilih paket ini</a>`);
});

const latihan = [
  { nama: 'Treadmill', kategori: 'Kardio', foto: 'tradmil', info: 'Latihan lari untuk daya tahan.' },
  { nama: 'Dumbbell', kategori: 'Angkat beban', foto: 'dumbel', info: 'Latihan kekuatan otot.' },
  { nama: 'Kelas bersama Andi', kategori: 'Kardio', foto: 'andi', pelatih: 'PL01', info: 'Didampingi pelatih spesialis kardio.' },
  { nama: 'Kelas bersama Maikel', kategori: 'Angkat beban', foto: 'maikel', pelatih: 'PL02', info: 'Didampingi pelatih spesialis angkat beban.' }
];

function tampilLatihan() {
  const f = $('filter').value;
  $('daftarLatihan').innerHTML = latihan.filter(l => !f || l.kategori === f).map(l => `<div class="col-md-6 col-lg-3"><div class="kartu h-100">
    ${foto(l.foto, l.nama)}
    <div class="p-3"><span class="badge text-bg-success">${l.kategori}</span><h3 class="fs-6 mt-2">${l.nama}</h3><p class="small mb-0">${l.info}</p>${l.pelatih ? '<div class="mt-2">' + tombol('detail', l.pelatih, 'Detail') + '</div>' : ''}</div></div></div>`).join('');
}
$('filter').addEventListener('change', tampilLatihan);
$('daftarLatihan').addEventListener('click', e => {
  const id = e.target.dataset.id;
  if (id) detailPelatih(id);
});
tampilLatihan();

const tentang = document.querySelector('.tinggi img');
tentang.addEventListener('error', () => tentang.remove());
if (tentang.complete && !tentang.naturalWidth) tentang.remove();
