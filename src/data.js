// =====================================================================
// NAMA PRINCIPAL (tampil di bawah tanda tangan pada PDF)
// Ketik nama di antara tanda kutip. Contoh:
//   export const NAMA_PRINCIPAL = 'Budi Santoso, M.Pd.'
// Jika dikosongkan (''), PDF hanya menampilkan titik-titik.
// =====================================================================
export const NAMA_PRINCIPAL = 'isi nama Kepala Sekolah disini'

export const SKALA = { 7: 98, 6: 90, 5: 85, 4: 75, 3: 70, 2: 60, 1: 50 }

// =====================================================================
// DAFTAR MATA PELAJARAN
// Menambah mapel: tulis satu baris baru SEBELUM tanda ] dengan format
//   ['Nama Indonesia', 'Nama Inggris'],
// Contoh:
//   ['Fisika', 'Physics HL'],
//   ['Kimia', 'Chemistry SL'],
// Catatan:
// - Jangan lupa koma di akhir baris.
// - Jika nama memuat tanda kutip tunggal, apit dengan kutip ganda: "Al-Qur'an"
// - Pasangan nama Indonesia + Inggris tidak boleh sama persis dengan baris lain.
// - Urutan di sini = urutan di menu pilihan.
// =====================================================================
export const MAPEL_AWAL = [
  ['Pendidikan Agama dan Budi Pekerti', 'Religion'],
  ['Pendidikan Pancasila', 'Civics'],
  ['Bahasa dan Sastra Indonesia', 'Indonesian A: Language and Literature HL'],
  ['Bahasa Inggris', 'English B HL'],
  ['Matematika', 'Mathematics: Applications and Interpretation SL'],
  ['Biologi', 'Biology SL'],
  ['Masyarakat Digital', 'Digital Society SL'],
  ['Manajemen Bisnis', 'Business Management HL'],
  ['Manajemen Bisnis', 'Business Management SL'],
  ['Contoh', 'Sample SL'],
].map(([id, en]) => ({ id, en }))

export function rataRata(dipilih, sem) {
  const n = dipilih.map(m => SKALA[m.nilai[sem]]).filter(Boolean)
  if (!n.length) return ''
  return (n.reduce((a, b) => a + b, 0) / n.length).toLocaleString('id-ID', { maximumFractionDigits: 2 })
}
