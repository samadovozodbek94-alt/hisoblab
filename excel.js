import { payments, rate, practiceTask } from './practice.js'
import { workbookTasks } from './workbookTasks.js'
import { addPracticePages } from './workbook.js'
import { builtIn, extraWork } from './extensions.js'
import { studio } from './studio.js'
import { unzipSync, strFromU8, zipSync, strToU8 } from 'fflate'
export const first = () => Uint8Array.from(atob(EXCEL), (c) => c.charCodeAt(0))
export function download(name, data, type = 'application/octet-stream') {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([data], { type }))
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
const xml = (s) => new DOMParser().parseFromString(s, 'application/xml')
const nodes = (parent, tag) => Array.from(parent.getElementsByTagNameNS('*', tag))
function readPage(page, strings) {
  const map = {}, shared = new Map()
  for (const c of nodes(page, 'c')) {
    const key = c.getAttribute('r')
    const v = nodes(c, 'v')[0]?.textContent
    const formula = nodes(c, 'f')[0]
    let f = formula?.textContent?.replace(/_xlfn\./gi, '')
      .replace(/("[^"]*")|\s/g, (x, t) => t || '').toUpperCase()
    // Excel can store one master formula for a block filled down or across.
    if (formula?.getAttribute('t') === 'shared') {
      const id = formula.getAttribute('si')
      if (f) shared.set(id, { key, f })
      else if (shared.has(id)) {
        const base = shared.get(id)
        const dx = key.charCodeAt(0) - base.key.charCodeAt(0)
        const dy = Number(key.slice(1)) - Number(base.key.slice(1))
        f = base.f.replace(/"[^"]*"|(\$?)([A-Z])(\$?)(\d+)/g, (all, col, letter, row, n) =>
          !letter ? all : (col ? col + letter : String.fromCharCode(letter.charCodeAt(0) + dx)) +
          (row ? row + n : Number(n) + dy))
      }
    }
    map[key] = {
      v: c.getAttribute('t') === 's' ? strings[v] :
        c.getAttribute('t') === 'inlineStr' ? nodes(c, 'is')[0]?.textContent : v,
      f,
    }
  }
  return map
}
export function cells(buf) {
  if (buf.byteLength > 8e6) throw Error('Fayl 8 MB dan katta')
  let len = 0
  const files = unzipSync(new Uint8Array(buf), {
    filter: x => {
      if (!/^xl\/(?:worksheets\/sheet\d+\.xml|sharedStrings\.xml|workbook\.xml|_rels\/workbook\.xml\.rels)$/.test(x.name)) return false
      if ((len += x.originalSize) > 18e6) throw Error('Jadval juda katta')
      return true
    },
  })
  const doc = path => xml(strFromU8(files[path] || new Uint8Array()))
  const links = new Map(nodes(doc('xl/_rels/workbook.xml.rels'), 'Relationship').map(r => {
    const path = r.getAttribute('Target') || ''
    return [r.getAttribute('Id'), path.startsWith('/') ? path.slice(1) : 'xl/' + path]
  }))
  const sheets = new Map(nodes(doc('xl/workbook.xml'), 'sheet').map((s, i) => [
    s.getAttribute('name'),
    links.get(s.getAttribute('r:id')) || 'xl/worksheets/sheet' + (i+1) + '.xml',
  ]))
  const strings = files['xl/sharedStrings.xml'] ? nodes(doc('xl/sharedStrings.xml'), 'si').map(s=>s.textContent) : []
  function read(name) {
    const path = sheets.get(name)
    if (!path || !files[path]) throw Error('«' + name + '» varag‘i topilmadi. Varaq nomlarini tekshiring.')
    return readPage(doc(path), strings)
  }
  if ([...sheets.keys()].some(name => /^Mustaqil [1-5]$/.test(name)))
    return { exercises: Array.from({length: 5}, (_, i) => read('Mustaqil ' + (i + 1))) }
  return read('Mustaqil')
}
export function grade(map) {
  let list = [],
    score = 0
  function rule(key, ok, points, answer, reason) {
    if (ok) score += points
    list.push({ key, ok, answer, reason, actual: map[key]?.f || map[key]?.v || 'Bo‘sh' })
  }
  rule('B2', +map.B2?.v === rate, 10, '12700', 'Kursni sinov qiymatiga o‘zgartiring.')
  payments.forEach((v, j) => {
    let i = j + 5,
      c = 'C' + i,
      x = 'B' + i,
      y = '$B$2',
      a = map[c]
    rule(
      c,
      +map[x]?.v === v &&
        [x + '*' + y, y + '*' + x].includes(a?.f) &&
        (a.v == null || a.v === '' || +a.v === v * +map.B2?.v),
      8,
      x + '*' + y,
      'B ustunidagi summani va kursni tekshiring. F4 bilan kursni mahkamlang.',
    )
  })
  rule(
    'C11',
    (map.C11?.v == null || map.C11.v === '' || +map.C11.v === 300 * +map.B2?.v) &&
      ['SUM(C5:C10)', 'C5+C6+C7+C8+C9+C10'].includes(map.C11?.f),
    12,
    'SUM(C5:C10)',
    'Olti qatorni jamlang.',
  )
  for (let i of [16, 17])
    for (let b of 'BCD') {
      let x = '$A' + i,
        y = b + '$15'
      rule(
        b + i,
        +map['A' + i]?.v === (i === 16 ? 15 : 24) &&
          +map[b + '15']?.v === { B: 12400, C: 12500, D: 12700 }[b] &&
          [x + '*' + y, y + '*' + x].includes(map[b + i]?.f),
        5,
        x + '*' + y,
        'A ustuni va 15-qator mahkamlanadi.',
      )
    }
  const fixed = {
    B2: 12700,
    A16: 15,
    A17: 24,
    B15: 12400,
    C15: 12500,
    D15: 12700,
    B5: 15,
    B6: 24,
    B7: 36,
    B8: 48,
    B9: 65,
    B10: 112,
  }
  const changes = Object.keys(fixed).filter((k) => Number(map[k]?.v) !== fixed[k])
  if (changes.length) {
    list.unshift({
      key: 'Manba',
      ok: false,
      actual: changes.join(', '),
      answer: changes.map((k) => k + ' = ' + fixed[k]).join(', '),
      reason: 'Kursni 12 700 ga o‘rnating va manba qiymatlarini tiklang.',
    })
    score = 0
  }
  return { list, score }
}
import { lab, calc, inspect, rus } from './engine.js'
import { demo, steps } from './guide.js'
export function sheet(l) {
  const f = unzipSync(first()),
    a = lab(l),
    styles = 'xl/styles.xml'
  if (a.questionOnly) throw Error('Bu dars uchun Excel mashqi berilmagan.')
  f[styles] = strToU8(strFromU8(f[styles]).replaceAll('<alignment ', '<alignment wrapText="1" '))
  if (l.id === 1) {
    addPracticePages(f, l)
    return zipSync(f)
  }
  const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  function page(id, grid, text) {
    let k = 'xl/worksheets/sheet' + id + '.xml',
      s = strFromU8(f[k])
        .split('<cols>')[0]
        .replace(/<dimension[^>]+>/, '<dimension ref="A1:H35"/>')
    let lines = {},
      merges = []
    function add(cell, v, style) {
      const n = +cell.slice(1)
      lines[n] ??= []
      lines[n].push(
        '<c r="' +
          cell +
          '" s="' +
          style +
          '" ' +
          (typeof v === 'number'
            ? '><v>' + v + '</v>'
            : v === ''
              ? '/>'
              : 't="inlineStr"><is><t xml:space="preserve">' + esc(v) + '</t></is>') +
          (v === '' ? '' : '</c>'),
      )
    }
    Object.entries(grid).forEach(([key, v]) => add(key, v, key.endsWith('1') ? 2 : 3))
    if (id === 3) {
      add('H1', 'Javob', 2)
      add('H2', 'Formula ↓', 3)
      add('H3', '', 4)
    }
    let start = id === 3 ? 11 : 1
    text.forEach((v, i) => {
      let n = start + i
      add('A' + n, v, i === 0 ? 1 : i % 2 === 1 ? 2 : 3)
      merges.push('<mergeCell ref="A' + n + ':H' + n + '"/>')
    })
    s +=
      '<cols><col min="1" max="8" width="16" customWidth="1"/></cols><sheetData>' +
      Object.keys(lines)
        .sort((x, y) => x - y)
        .map(
          (n) =>
            '<row r="' +
            n +
            '" customHeight="1" ht="' +
            (n < start
              ? 28
              : Math.max(
                  34,
                  Math.min(
                    290,
                    text[n - start].split('\n').length * 18 +
                      Math.floor(text[n - start].length / 90) * 20 +
                      17,
                  ),
                )) +
            '">' +
            lines[n].join('') +
            '</row>',
        )
        .join('') +
      '</sheetData><mergeCells count="' +
      merges.length +
      '">' +
      merges.join('') +
      '</mergeCells><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="1"/></worksheet>'
    f[k] = strToU8(s)
  }
  page(1, {}, [
    'HisobLab   /   ' + l.id + '   ' + l.title,
    'Tushuncha',
    a.why,
    'Tayyorlash',
    builtIn(l.id) ? 'Avval «Namuna» varag‘ini ko‘ring. Keyingi beshta varaqda jadvallar tayyor. Har birida boshqa topshiriq bor.' : steps(l)[0],
    ...(studio[l.id - 96] ? [studio[l.id - 96][0], studio[l.id - 96].slice(1).join(' • ')] : []),
    'Tekshiruv',
    builtIn(l.id) ? 'Javobni yozayotganda chapdagi jadval kataklarini tanlang. Formulangiz = belgisi bilan boshlansin.' : steps(l)[2],
    'Topshirish',
    ...(builtIn(l.id) ? [
      '«Mustaqil 1» dan «Mustaqil 5» gacha har bir varaqda H3 ga formula yozing. Asl jadvalni o‘zgartirmang.',
      'Baholash',
      'Har bir mashq 20 ball. Bitta .xlsx faylni saqlang va HisobLab saytiga yuklang. O‘tish uchun 80 ball kerak.',
    ] : ['Mustaqil varag‘ida H3 ga hisoblash formulasini yozing. Saqlang va saytga yuklang.']),
  ])
  page(2, {}, [
    'HisobLab   /   Ishlangan misol',
    'Vazifa',
    l.q,
    'Yechish',
    demo(l),
    'Tahlil',
    a.work,
    'Natija',
    String(l.n),
    'Maslahat',
    l.tip,
  ])
  if (builtIn(l.id)) {
    addPracticePages(f, l)
    return zipSync(f)
  }
  const task = practiceTask(l, a)
  page(3, a.grid, [
    'Mustaqil ish   /   ' + l.title,
    '1. Savol',
    task.q,
    '2. Ishora',
    task.hint || 'Jadvaldagi qiymatlardan foydalaning.',
    '3. Javobni tekshirish',
    'Sariq H3 katagiga formula yozing. Asl jadvalni o‘zgartirmang. Faylni saqlang va saytga yuklang.',
    '4. Qo‘shimcha mashq (alohida nusxada)',
    task.extra || '',
  ])
  return zipSync(f)
}
function assessSingle(a, map) {
  const c = map.H3 || {}
  if (a.questionOnly) throw Error('Bu dars uchun Excel mashqi berilmagan.')
  const actualGrid = {},
    changes = []
  for (const [k, v] of Object.entries(a.grid)) {
    let raw = map[k]?.v ?? ''
    actualGrid[k] = typeof v === 'number' && raw !== '' ? Number(raw) : raw
    if (actualGrid[k] !== v || map[k]?.f) changes.push(k)
  }
  const ok = !changes.length
  const msg = inspect(a, c.f),
    pass = !msg
  let computed
  try {
    computed = calc(c.f, actualGrid)
  } catch {}
  const actual = c.v != null && c.v !== '' ? c.v : computed
  const correct =
    Number.isFinite(computed) && Math.abs(computed - a.n) < 1e-5 && Math.abs(Number(actual) - a.n) < 1e-5
  const list = [
    {
      key: 'Manba',
      actual: ok ? 'Asl' : changes.join(', '),
      ok,
      answer: 'Asl jadval',
      reason: 'Manba qiymatlarini qaytaring.',
    },
    { key: 'H3', actual: c.f || c.v || 'Bo‘sh', answer: '=' + rus(a.fx), ok: pass, reason: msg },
    {
      key: 'Qiymat',
      actual: actual ?? 'Bo‘sh',
      ok: correct,
      reason: 'Hisobni tekshiring va saqlang.',
      answer: String(a.n),
    },
  ]
  return { score: ok ? 10 + (pass ? 65 : 0) + (correct ? 25 : 0) : 0, list }
}

function checkExercise(a, map) {
  if (a.payments) {
    const failed = grade(map).list.filter(x => !x.ok)
    if (!failed.length) return { ok: true }
    return {
      ok: false, actual: failed.map(o => o.key).join(', '),
      reason: failed[0].reason,
      answer: failed.map(o => o.key + ' = ' + o.answer).join('\n'),
    }
  }
  const h = map.H3 || {}
  const c = h
  const check = assessSingle(a, { ...map, H3: c })
  const [source, formula, value] = check.list
  let reason = ''
  if (!source.ok) reason = source.reason
  else if (!c.f) reason = 'Sariq H3 katagiga = bilan boshlanadigan formula yozing.'
  else if (!formula.ok) reason = formula.reason
  else if (!value.ok) reason = value.reason
  else if (a.lock && !c.f.toUpperCase().includes(a.lock)) reason = a.hint
  else if (a.probe) {
    try {
      for (const changes of a.probe) {
        const grid = { ...a.grid, ...changes }
        if (Math.abs(calc(c.f, grid) - calc(a.fx, grid)) > 0.00001)
          reason = 'Jadval qiymatlari o‘zgarganda ham formula ishlashi kerak. ' + a.hint
      }
    } catch { reason = a.hint }
  }
  return { ok: !reason, actual: !source.ok ? source.actual : formula.actual, reason,
    answer: 'H3  =' + rus(a.fx) + '\n' + (rus(a.fx) !== a.fx ? 'EN  =' + a.fx + '\n' : '') + 'Natija  ' + a.n }
}

export function assess(l, map) {
  if (map.exercises) {
    const tasks = workbookTasks(l)
    if(l.id>10 && builtIn(l.id) && map.exercises[4]?.E3?.v && tasks[4].q!==map.exercises[4].E3.v){
      const previous=extraWork(l,true)[4]
      if(previous.q===map.exercises[4].E3.v)tasks[4]=previous
    }
    const header = map.exercises[1]?.E1?.v
    if (!tasks.length || map.exercises.length !== tasks.length ||
      (header && !String(header).startsWith(l.id + '-dars ')))
      throw Error('Bu fayl boshqa darsga tegishli. ' + l.id + '-dars faylini yuklang.')
    const list = tasks.map((a, i) => ({
      key: 'Mustaqil ' + (i+1), title: a.title, ...checkExercise(a, map.exercises[i]),
    }))
    const solved = list.filter(o => o.ok).length
    return { list, solved, score: solved * 20 }
  }
  // Retain the original marking scheme for files downloaded before this update.
  const result = l.id === 1 ? grade(map) : assessSingle(lab(l), map)
  if (builtIn(l.id)) result.legacy = true
  return result
}
