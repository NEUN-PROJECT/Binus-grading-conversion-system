import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'
import { SKALA, rataRata, NAMA_PRINCIPAL } from './data'
import { KOP } from './kop'

// Posisi tanda tangan (mm dari tepi atas kertas; tinggi A4 = 297).
// Angka lebih besar = posisi lebih rendah.
const TTD = { x: 157.5, garis: 273, jabatan: 278 }

const ABU = [217, 217, 217], GELAP = [166, 166, 166]
const PREDIKAT = [
  ['91 - 100', 'Konsisten menghasilkan karya berkualitas tinggi dan inovatif.', 'Produces high-quality, frequently innovative work.', 23.7],
  ['86 - 90', 'Mampu menghasilkan karya berkualitas tinggi dan cukup inovatif.', 'Produces high-quality, occasionally innovative work.', 26.7],
  ['76 - 85', 'Menghasilkan karya berkualitas tinggi.', 'Produces generally high-quality work.', 15],
  ['71 - 75', 'Menghasilkan karya berkualitas baik.', 'Produces good-quality work.', 12.5],
  ['61 - 70', 'Menghasilkan karya berkualitas cukup baik.', 'Produces work of an acceptable quality.', 13.5],
  ['51 - 60', 'Menghasilkan karya berkualitas cukup.', 'Produces work of limited quality.', 12],
  ['< 50', 'Masih kurang dapat menghasilkan karya berkualitas.', 'Produces work of very limited quality.', 22.5],
]

// Sel dua bahasa: Indonesia tegak, Inggris miring
const dua = (id, en, extra) => ({ content: '', dua: { id, en }, ...extra })

function tabel(doc, size, opsi) {
  const tinggi = size * 0.3528 * 1.2
  autoTable(doc, {
    theme: 'grid',
    ...opsi,
    styles: { font: 'times', fontSize: size, textColor: 0, lineColor: 0, lineWidth: 0.2, cellPadding: 1.2, valign: 'middle', ...opsi.styles },
    didParseCell: ({ cell, column }) => {
      const d = cell.raw?.dua
      if (!d) return
      const lebar = opsi.columnStyles[column.index].cellWidth - 3
      doc.setFontSize(size)
      doc.setFont('times', 'normal')
      const a = doc.splitTextToSize(d.id, lebar)
      doc.setFont('times', 'italic')
      const b = doc.splitTextToSize(d.en, lebar)
      cell.text = [...a, ...b]
      cell.tegak = a.length
    },
    willDrawCell: ({ cell }) => {
      if (cell.tegak) { cell.baris = cell.text; cell.text = [] }
    },
    didDrawCell: ({ cell }) => {
      if (cell.raw === '< 50') { // garis bawah membentuk tanda "kurang dari sama dengan"
        const x = cell.x + cell.width / 2 - doc.getTextWidth('< 50') / 2
        const y = cell.y + cell.height / 2 + 1.5
        doc.setLineWidth(0.2).line(x, y, x + doc.getTextWidth('<'), y)
      }
      if (!cell.baris) return
      const tengah = cell.styles.halign === 'center'
      const x = tengah ? cell.x + cell.width / 2 : cell.x + 1.2
      let y = cell.y + (cell.height - cell.baris.length * tinggi) / 2 + tinggi * 0.75
      cell.baris.forEach((t, i) => {
        doc.setFont('times', i < cell.tegak ? 'normal' : 'italic').setFontSize(size)
        doc.text(t, x, y, { align: tengah ? 'center' : 'left' })
        y += tinggi
      })
    },
  })
}

function susun(data, size) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const { siswa, mapel, maksimum } = data
  const aktif = siswa.semester === '2' ? [1, 2] : [1]

  // KOP digambar paling awal supaya berada di belakang isi
  doc.addImage(KOP, 'JPEG', 0, 0, 210, 297)

  doc.setFont('times', 'normal').setFontSize(16).text('RAPOR SEKOLAH', 105, 49, { align: 'center' })
  doc.setFont('times', 'italic').setFontSize(13).text('School Report Card', 105, 56, { align: 'center' })

  const isi = v => `:  ${v}`
  tabel(doc, 9, {
    startY: 63.5,
    margin: { left: 25, right: 14 },
    tableWidth: 171,
    styles: { minCellHeight: 11.4 },
    columnStyles: { 0: { cellWidth: 52 }, 1: { cellWidth: 35 }, 2: { cellWidth: 28 }, 3: { cellWidth: 56 } },
    body: [
      [dua('Nama Siswa', 'Student Name'), { content: isi(siswa.nama), colSpan: 3 }],
      [dua('Nomor Induk BINUSIAN', 'BINUSIAN ID'), isi(siswa.nib), dua('Kelas', 'Grade Level'), isi(siswa.kelas)],
      [dua('Nomor Induk Siswa Nasional', 'National Student ID Number'), isi(siswa.nisn), dua('Tahun Ajaran', 'Academic Year'), isi(siswa.tahun)],
    ],
  })
  const atas = doc.lastAutoTable.finalY + 10

  const nilai = (m, s) => {
    const v = aktif.includes(s) ? SKALA[m.nilai[s]] : ''
    const kosong = aktif.includes(s) && !v
    return { content: v || '', styles: kosong ? { fillColor: GELAP } : {} }
  }
  const tengah = { halign: 'center' }
  tabel(doc, size, {
    startY: atas,
    margin: { left: 12, bottom: 29 }, // ruang untuk footer KOP
    tableWidth: 86,
    columnStyles: { 0: { cellWidth: 64 }, 1: { cellWidth: 11, ...tengah }, 2: { cellWidth: 11, ...tengah } },
    headStyles: { fillColor: ABU, fontStyle: 'normal', halign: 'center' },
    head: [
      [dua('Keterangan', 'General Descriptor', { rowSpan: 2, styles: tengah }), { content: 'Semester', colSpan: 2 }],
      ['1', '2'],
    ],
    body: [
      ...mapel.map(m => [dua(m.id, m.en), nilai(m, 1), nilai(m, 2)]),
      [dua('Rata-rata', 'Average'), rataRata(mapel, 1), aktif.includes(2) ? rataRata(mapel, 2) : ''],
      [dua('Nilai Maksimum', 'Maximum'), maksimum, aktif.includes(2) ? maksimum : ''],
    ],
  })
  if (doc.getNumberOfPages() > 1) return null

  tabel(doc, 9, {
    startY: atas,
    margin: { left: 110, right: 5 },
    tableWidth: 95,
    columnStyles: { 0: { cellWidth: 17, ...tengah }, 1: { cellWidth: 78 } },
    headStyles: { fillColor: ABU, fontStyle: 'normal', halign: 'center', minCellHeight: 16 },
    head: [[{ content: 'Nilai\nGrade' }, dua('Keterangan', 'General Descriptor', { styles: tengah })]],
    body: PREDIKAT.map(([g, id, en, h]) => [{ content: g, styles: { minCellHeight: h } }, dua(id, en)]),
  })

  doc.setFont('times', 'normal').setFontSize(9)
  const nama = NAMA_PRINCIPAL.trim()
  if (nama) {
    doc.text(nama, TTD.x, TTD.garis, { align: 'center' })
    const lebar = doc.getTextWidth(nama)
    doc.setLineWidth(0.2).line(TTD.x - lebar / 2, TTD.garis + 1, TTD.x + lebar / 2, TTD.garis + 1)
  } else {
    doc.text('………………..', TTD.x, TTD.garis, { align: 'center' })
  }
  doc.text('Principal', TTD.x, TTD.jabatan, { align: 'center' })
  return doc
}

export function unduhPdf(data) {
  // perkecil huruf tabel mapel sampai muat satu halaman
  for (const size of [9, 8, 7, 6]) {
    const doc = susun(data, size)
    if (doc) return doc.save(`Rapor_${data.siswa.nama.replace(/[^\p{L}\p{N}]+/gu, '_')}.pdf`)
  }
  throw new Error('Mata pelajaran terlalu banyak untuk satu halaman. Kurangi beberapa.')
}
