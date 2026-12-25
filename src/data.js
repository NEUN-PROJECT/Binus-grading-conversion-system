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
  ['Pendidikan Pancasila', 'Civics'],
  ['Pendidikan Agama dan Budi Pekerti', 'Religion'],
  ['Bahasa Indonesia', 'Indonesian B HL'],
  ['Bahasa Indonesia', 'Indonesian B SL'],
  ['Bahasa Indonesia', 'Indonesian ab initio SL'],
  ['Bahasa dan Sastra Indonesia', 'Indonesian A: Language and Literature HL'],
  ['Bahasa dan Sastra Indonesia', 'Indonesian A: Language and Literature SL'],
  ['Bahasa Inggris', 'English B HL'],
  ['Bahasa dan Sastra Inggris', 'English A: Language and Literature HL'],
  ['Bahasa dan Sastra Inggris', 'English A: Language and Literature SL'],
  ['Bahasa dan Sastra Korea', 'Korean A: Language and Literature HL'],
  ['Bahasa dan Sastra Korea', 'Korean A: Language and Literature SL'],
  ['Bahasa Mandarin', 'Chinese B SL'],
  ['Bahasa Prancis', 'French ab initio SL'],
  ['Manajemen', 'Business Management HL'],
  ['Manajemen', 'Business Management SL'],
  ['Teknologi Informasi', 'Digital Society HL'],
  ['Teknologi Informasi', 'Digital Society SL'],
  ['Ekonomi', 'Economics HL'],
  ['Ekonomi', 'Economics SL'],
  ['Geografi', 'Geography HL'],
  ['Geografi', 'Geography SL'],
  ['Sejarah', 'History HL'],
  ['Sejarah', 'History SL'],
  ['Psikologi', 'Psychology HL'],
  ['Psikologi', 'Psychology SL'],
  ['Ilmu Lingkungan', 'Environmental systems and societies SL'],
  ['Biologi', 'Biology HL'],
  ['Biologi', 'Biology SL'],
  ['Kimia', 'Chemistry HL'],
  ['Kimia', 'Chemistry SL'],
  ['Fisika', 'Physics HL'],
  ['Fisika', 'Physics SL'],
  ['Teknik Informatika', 'Computer Science HL'],
  ['Teknik Informatika', 'Computer Science SL'],
  ['Matematika Tingkat Lanjut', 'Mathematics AA HL'],
  ['Matematika', 'Mathematics AA SL'],
  ['Matematika Tingkat Lanjut', 'Mathematics AI HL'],
  ['Matematika', 'Mathematics AI SL'],
  ['Seni Rupa', 'Visual Arts HL'],
  ['Seni Rupa', 'Visual Arts SL'],
  ['Teater', 'Theatre HL'],
  ['Teater', 'Theatre SL'],
].map(([id, en]) => ({ id, en }))

export function rataRata(dipilih, sem) {
  const n = dipilih.map(m => SKALA[m.nilai[sem]]).filter(Boolean)
  if (!n.length) return ''
  return (n.reduce((a, b) => a + b, 0) / n.length).toLocaleString('id-ID', { maximumFractionDigits: 2 })
}
