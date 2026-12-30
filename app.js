// Fungsi bersama untuk semua halaman.
// Data disimpan di localStorage (simulasi frontend, bukan database asli).
const KUNCI = 'sistemFitnes';
const salin = o => JSON.parse(JSON.stringify(o));
let db;
try { db = JSON.parse(localStorage.getItem(KUNCI)); } catch (e) { db = null; }
if (!db) db = salin(DATA_AWAL);

const $ = id => document.getElementById(id);
const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(db)); } catch (e) {} };

// Mencegah teks input dibaca sebagai HTML
const aman = t => String(t ?? '-').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// Harga di SQL berbentuk teks "150.000"
const angka = t => Number(String(t || 0).replace(/\./g, ''));
const rp = n => 'Rp ' + n.toLocaleString('id-ID');

// Tanggal di SQL berbentuk dd/mm/yyyy
const keTanggal = t => { const [d, m, y] = t.split('/').map(Number); return new Date(y, m - 1, d); };
const keTeks = d => [d.getDate(), d.getMonth() + 1].map(n => String(n).padStart(2, '0')).join('/') + '/' + d.getFullYear();
const hariIni = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const dariInput = v => { const [y, m, d] = v.split('-'); return `${d}/${m}/${y}`; };
const isoHariIni = () => keTeks(hariIni()).split('/').reverse().join('-');

function statusDaftar(p) {
  if (hariIni() < keTanggal(p.tanggal_mulai)) return 'belum mulai';
  return hariIni() > keTanggal(p.tanggal_selesai) ? 'selesai' : 'aktif';
}

const cariData = (tabel, kolom, nilai) => db[tabel].find(x => x[kolom] === nilai) || {};
const anggota = id => cariData('anggota', 'id_anggota', id);
const paketById = id => cariData('paket', 'id_paket', id);
const pelatih = id => cariData('pelatih', 'id_pelatih', id);
const daftarById = id => cariData('pendaftaran', 'id_pendaftaran', id);

// Detail profil pelatih (dipakai di Beranda dan Data Master)
function detailPelatih(id) {
  const p = pelatih(id);
  const jadwal = db.jadwal_latihan.filter(j => j.id_pelatih === id)
    .sort((a, b) => keTanggal(a.tanggal) - keTanggal(b.tanggal))
    .map(j => `<li>${aman(j.tanggal)}, ${aman(j.jam_mulai)} - ${aman(j.jam_selesai)}: ${aman(anggota(j.id_anggota).nama)} (${aman(j.jenis_latihan)})</li>`).join('');
  bukaModal('Profil pelatih ' + p.nama_pelatih, rincian({ ID: p.id_pelatih, Nama: p.nama_pelatih, Telepon: p.no_telepon, Spesialisasi: p.spesialisasi })
    + `<hr><b>Jadwal melatih</b><ul class="mb-0">${jadwal || '<li>Belum ada.</li>'}</ul>`);
}

// ID baru: M11, RE-12, BY13, J09
function idBaru(tabel, kolom, awalan) {
  const max = Math.max(0, ...db[tabel].map(x => Number(x[kolom].replace(/\D/g, ''))));
  return awalan + String(max + 1).padStart(2, '0');
}

const warna = { aktif: 'success', lunas: 'success', baik: 'success', selesai: 'secondary', 'belum mulai': 'info', belum: 'warning', rusak: 'danger' };
const badge = s => `<span class="badge text-bg-${warna[s] || 'secondary'}">${aman(s)}</span>`;
const tombol = (aksi, id, teks, gaya = 'success') => `<button type="button" class="btn btn-outline-${gaya} btn-sm me-1 mb-1" data-aksi="${aksi}" data-id="${id}">${teks}</button>`;

// Mengisi isi tabel, tampilkan pesan jika kosong
function isiTabel(id, baris) {
  const kolom = $(id).closest('table').querySelectorAll('th').length;
  $(id).innerHTML = baris.length
    ? baris.map(b => '<tr>' + b.map(s => `<td>${s}</td>`).join('') + '</tr>').join('')
    : `<tr><td colspan="${kolom}" class="text-center text-muted">Tidak ada data.</td></tr>`;
}
const cocok = (kata, ...teks) => teks.join(' ').toLowerCase().includes(kata.trim().toLowerCase());

function bukaModal(judul, html) {
  $('mJudul').textContent = judul;
  $('mIsi').innerHTML = html;
  bootstrap.Modal.getOrCreateInstance($('modal')).show();
}
const tutupModal = () => bootstrap.Modal.getOrCreateInstance($('modal')).hide();
const rincian = obj => '<dl class="row mb-0">' + Object.entries(obj).map(([k, v]) => `<dt class="col-5">${k}</dt><dd class="col-7">${aman(v)}</dd>`).join('') + '</dl>';

$('resetData').addEventListener('click', () => {
  if (!confirm('Hapus semua perubahan dan kembalikan data awal?')) return;
  try { localStorage.removeItem(KUNCI); } catch (e) {}
  location.reload();
});
