import { strFromU8, strToU8 } from 'fflate'
import { workbookTasks } from './workbookTasks.js'

const escapeText = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const sheetType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml'
const nameOf = i => 'Mustaqil ' + (i + 1)

function practicePage(l, a, i) {
  const rows = Array.from({length: 10}, () => [])
  const merges = []
  function put(ref, v, style, end) {
    const content = typeof v === 'number'
      ? '><v>' + v + '</v></c>'
      : v === null || v === '' ? '/>' : ' t="inlineStr"><is><t>' + escapeText(v) + '</t></is></c>'
    rows[Number(ref.slice(1))-1].push('<c r="' + ref + '" s="' + style + '"' + content)
    if (end) merges.push('<mergeCell ref="' + ref + ':' + end + '"/>')
  }
  for (const [ref, v] of Object.entries(a.grid)) put(ref, v, ref.endsWith('1') ? 2 : 3)
  put('E1', l.id + '-dars   /   ' + l.title, 1, 'G1')
  put('E2', (i + 1) + ' / 5     ' + (i ? a.title : 'Mustaqil ish'), 2, 'G2')
  put('E3', a.q, 3, 'G5')
  put('E6', 'Ishora', 2, 'G6')
  put('E7', a.hint, 3, 'G8')
  put('H1', 'Javob', 2)
  put('H2', 'Formula ↓', 3)
  put('H3', null, Number.isInteger(a.n) ? 4 : 7)
  put('A9', i === 4 ? '5 / 5     Yakunlash' : 'Keyingi mashq    →    ' + nameOf(i + 1), 1, 'H9')
  put('A10', i === 4
    ? 'Beshta varaqni tekshiring. Faylni .xlsx shaklida saqlang va HisobLab saytiga yuklang.'
    : 'Sariq H3 katagiga formula yozing. Jadvalni o‘zgartirmang. Har bir to‘g‘ri mashq uchun 20 ball olasiz.', 3, 'H10')
  const data = rows.map((cells, i) => '<row r="' + (i+1) + '" ht="' + (i===9 ? 42 : i>=2 && i<=4 ? Math.max(31,Math.ceil(a.q.length/48)*6+6) : i>=6 && i<=7 ? Math.max(31,Math.ceil(a.hint.length/48)*10+6) : 31) +
    '" customHeight="1">' + cells.sort().join('') + '</row>').join('')
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<worksheet xmlns="' + main + '"><sheetPr><tabColor rgb="FFEBA635"/><pageSetUpPr fitToPage="1"/></sheetPr>' +
    '<dimension ref="A1:H10"/><sheetViews><sheetView showGridLines="0" workbookViewId="0">' +
    '<selection activeCell="H3" sqref="H3"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="20"/>' +
    '<cols><col min="1" max="3" width="18" customWidth="1"/><col min="4" max="4" width="' + (a.grid.D1 ? 17 : 3) + '" customWidth="1"/>' +
    '<col min="5" max="7" width="21" customWidth="1"/><col min="8" max="8" width="20" customWidth="1"/></cols>' +
    '<sheetData>' + data + '</sheetData><mergeCells count="' + merges.length + '">' + merges.join('') +
    '</mergeCells><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="1"/></worksheet>'
}

// The seed file owns worksheet IDs 1–3 and relationship IDs 1–6.
export function addPracticePages(files, l) {
  const tasks = workbookTasks(l)
  const edit = (path, fn) => { files[path] = strToU8(fn(strFromU8(files[path]))) }
  let tabs = '', links = '', parts = '', names = ''
  tasks.forEach((a, i) => {
    const path = 'worksheets/sheet' + (i + 3) + '.xml'
    const rid = i === 0 ? 'rId3' : 'rId' + (i + 6)
    tabs += '<sheet name="' + nameOf(i) + '" sheetId="' + (i + 3) + '" r:id="' + rid + '"/>'
    names += '<vt:lpstr>' + nameOf(i) + '</vt:lpstr>'
    if (i > 0) {
      links += '<Relationship Id="' + rid + '" Type="' + rel + '/worksheet" Target="' + path + '"/>'
      parts += '<Override PartName="/xl/' + path + '" ContentType="' + sheetType + '"/>'
    }
    if (!a.payments) files['xl/' + path] = strToU8(practicePage(l, a, i))
  })
  edit('xl/workbook.xml', s => s.replace(/<sheet name="Mustaqil"[^>]*\/>/, tabs))
  edit('xl/_rels/workbook.xml.rels', s => s.replace('</Relationships>', links + '</Relationships>'))
  edit('[Content_Types].xml', s => s.replace('</Types>', parts + '</Types>'))
  edit('docProps/app.xml', s => s.replace('<vt:i4>3</vt:i4>', '<vt:i4>7</vt:i4>')
    .replace('size="3" baseType="lpstr"', 'size="7" baseType="lpstr"')
    .replace('<vt:lpstr>Mustaqil</vt:lpstr>', names))
  edit('xl/styles.xml', s => {
    const answer = s.match(/<xf numFmtId="164" fontId="3".*?<\/xf>/)[0]
    return s.replace('<cellXfs count="7">','<cellXfs count="8">')
      .replace('</cellXfs>', answer.replace('numFmtId="164"', 'numFmtId="4"') + '</cellXfs>')
  })
  if (l.id === 1) {
    edit('xl/sharedStrings.xml', s => s
      .replace('2. Mustaqil varag‘ida', '2. Mustaqil 1 varag‘ida')
      .replace('6. Faylni yangi kurs bilan saqlang. Barcha kurslar mashq uchun shartli.', '6. Mustaqil 2–5 varaqlarida sariq H3 kataklariga formulalarni yozing.')
      .replace('Vaqt taqsimoti', '5 ta mashq   /   har biri 20 ball')
      .replace(/Tushuncha 10 daqiqa[^<]*/, 'Faylni .xlsx shaklida saqlang va HisobLab saytiga yuklang.'))
  }
}
