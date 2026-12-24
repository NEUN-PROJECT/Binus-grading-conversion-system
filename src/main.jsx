import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MAPEL_AWAL, SKALA, rataRata } from './data'
import { unduhPdf } from './pdf'
import './style.css'

const KOSONG = { nama: '', nib: '', nisn: '', kelas: '', tahun: '2026/2027', semester: '1' }
const FIELD = [['nama', 'Nama siswa'], ['nib', 'Nomor Induk BINUSIAN'], ['nisn', 'NISN'], ['kelas', 'Kelas'], ['tahun', 'Tahun ajaran']]
const kunci = m => `${m.id}|${m.en}`

function muat() {
  try { return JSON.parse(localStorage.getItem('mapel-tambahan')) || [] } catch { return [] }
}

function App() {
  const [siswa, setSiswa] = useState(KOSONG)
  const [tambahan, setTambahan] = useState(muat)
  const [mapel, setMapel] = useState([])
  const [baru, setBaru] = useState({ id: '', en: '' })
  const [maksimum, setMaksimum] = useState('100')
  const [pesan, setPesan] = useState('')

  useEffect(() => {
    try { localStorage.setItem('mapel-tambahan', JSON.stringify(tambahan)) } catch { /* penyimpanan diblokir */ }
  }, [tambahan])

  const sems = siswa.semester === '2' ? ['1', '2'] : ['1']
  const tersedia = [...MAPEL_AWAL, ...tambahan].filter(m => !mapel.some(x => kunci(x) === kunci(m)))
  const pilih = m => setMapel(list => [...list, { ...m, nilai: {} }])
  const ubahNilai = (i, s, v) => setMapel(list => list.map((m, j) => j === i ? { ...m, nilai: { ...m.nilai, [s]: v } } : m))

  function tambah() {
    const m = { id: baru.id.trim(), en: baru.en.trim() }
    if (!m.id || !m.en) return setPesan('Isi nama mata pelajaran dalam bahasa Indonesia dan Inggris.')
    if ([...MAPEL_AWAL, ...tambahan].some(x => kunci(x).toLowerCase() === kunci(m).toLowerCase()))
      return setPesan('Mata pelajaran itu sudah ada di daftar.')
    setTambahan([...tambahan, m])
    pilih(m)
    setBaru({ id: '', en: '' })
    setPesan('')
  }

  function cetak() {
    if (FIELD.some(([k]) => !siswa[k].trim())) return setPesan('Lengkapi semua data siswa.')
    if (!mapel.length) return setPesan('Pilih minimal satu mata pelajaran.')
    const belum = mapel.find(m => !sems.some(s => m.nilai[s]))
    if (belum) return setPesan(`Nilai ${belum.id} (${belum.en}) belum diisi.`)
    try { unduhPdf({ siswa, mapel, maksimum }); setPesan('') } catch (e) { setPesan(e.message) }
  }

  return (
    <main>
      <h1>Rapor sekolah</h1>
      <h2>Data siswa</h2>
      <div className="grid">
        {FIELD.map(([k, label]) => (
          <label key={k}>{label}
            <input value={siswa[k]} onChange={e => setSiswa({ ...siswa, [k]: e.target.value })} />
          </label>
        ))}
        <label>Semester
          <select value={siswa.semester} onChange={e => setSiswa({ ...siswa, semester: e.target.value })}>
            <option value="1">1</option><option value="2">2</option>
          </select>
        </label>
      </div>

      <h2>Mata pelajaran</h2>
      <label>Pilih mata pelajaran
        <select value="" onChange={e => pilih(tersedia[e.target.value])}>
          <option value="" disabled>Pilih dari daftar</option>
          {tersedia.map((m, i) => <option key={kunci(m)} value={i}>{m.id} ({m.en})</option>)}
        </select>
      </label>
      <div className="grid">
        <label>Mapel baru (Indonesia)<input value={baru.id} onChange={e => setBaru({ ...baru, id: e.target.value })} /></label>
        <label>Mapel baru (Inggris)<input value={baru.en} onChange={e => setBaru({ ...baru, en: e.target.value })} /></label>
      </div>
      <button className="kedua" onClick={tambah}>Tambah mata pelajaran</button>

      {mapel.length > 0 && (
        <div className="geser">
          <table>
            <thead><tr><th>Mata pelajaran</th>{sems.map(s => <th key={s}>IB semester {s}</th>)}<th /></tr></thead>
            <tbody>
              {mapel.map((m, i) => (
                <tr key={kunci(m)}>
                  <td>{m.id}<br /><i>{m.en}</i></td>
                  {sems.map(s => (
                    <td key={s}>
                      <select aria-label={`${m.en} semester ${s}`} value={m.nilai[s] || ''} onChange={e => ubahNilai(i, s, e.target.value)}>
                        <option value="">-</option>
                        {[7, 6, 5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} = {SKALA[n]}</option>)}
                      </select>
                    </td>
                  ))}
                  <td><button className="kedua" onClick={() => setMapel(mapel.filter((_, j) => j !== i))}>Hapus</button></td>
                </tr>
              ))}
              <tr><th>Rata-rata</th>{sems.map(s => <th key={s}>{rataRata(mapel, s)}</th>)}<th /></tr>
            </tbody>
          </table>
        </div>
      )}

      <h2>Cetak</h2>
      <div className="grid">
        <label>Nilai maksimum<input type="number" value={maksimum} onChange={e => setMaksimum(e.target.value)} /></label>
      </div>
      {pesan && <p className="error" role="alert">{pesan}</p>}
      <button onClick={cetak}>Unduh PDF</button>{' '}
      <button className="kedua" onClick={() => { setSiswa(KOSONG); setMapel([]); setPesan('') }}>Siswa baru</button>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
