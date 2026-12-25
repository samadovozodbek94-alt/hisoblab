const assert = require('node:assert/strict')
const { lab } = require('./engine.js')
const {
  prepareLesson,
  cycleRef,
  restoreProfile,
  matches,
  moduleLessons,
  hasPractice,
} = require('./custom.js')
const { lessons } = require('./lessons.js')
const { assess, grade, sheet } = require('./excel.js')
global.EXCEL = require('node:fs').readFileSync('day1.xlsx').toString('base64')
let ref = '=B5*B2'
for (const end of ['$B$2', 'B$2', '$B2', 'B2']) {
  const [value, pos] = cycleRef(ref, ref.length)
  assert.equal(value, '=B5*' + end)
  assert.equal(pos, value.length)
  ref = value
}
assert.equal(cycleRef('=B5*B2', 3)[0], '=$B$5*B2')
for (let input of ['ВПР', 'vlookup']) assert.equal(lessons.filter((l) => matches(l, input)).length, 3)
const question = prepareLesson({
  id: 181,
  m: 0,
  title: 'Sinov',
  tip: 'Hisoblang',
  q: '3+4=?',
  n: 7,
  formula: '=3+4',
})
assert(!hasPractice(question))
assert.deepEqual(lab(question).grid, {})
assert.deepEqual(
  moduleLessons([...lessons, question], 0).map((l) => l.id),
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 181],
)
const task = prepareLesson({
  ...question,
  practiceRows: 'Soni | Narxi\n3 | 25\n5 | 10',
  practiceQuestion: 'Jami?',
  practiceFormula: '=SUMPRODUCT(A2:A3,B2:B3)',
})
assert.equal(lab(task).n, 125)
assert.ok(sheet(task).length)
assert.throws(() => prepareLesson({ ...task, practiceFormula: '=7' }))
const profile = {
  name: 'Sinov',
  id: 181,
  scores: { 181: 100 },
  notes: { 181: 'Qayd' },
  days: {},
  edits: {},
  stars: [],
  errors: [],
  projects: [],
  history: [],
}
assert.equal(restoreProfile(profile).notes[181], 'Qayd')
assert.throws(() => restoreProfile({ ...profile, id: 0 }))
const first = {
  A16: { v: 15 },
  A17: { v: 24 },
  B15: { v: 12400 },
  C15: { v: 12500 },
  D15: { v: 12700 },
  B2: { v: 12700 },
  C11: { f: 'SUM(C5:C10)' },
}
;[15, 24, 36, 48, 65, 112].forEach((v, j) => {
  first['B' + (j + 5)] = { v }
  first['C' + (j + 5)] = { f: 'B' + (j + 5) + '*$B$2' }
})
for (let i of [16, 17]) for (let b of 'BCD') first[b + i] = { f: '$A' + i + '*' + b + '$15' }
assert.equal(grade(first).score, 100)
assert.equal(grade({ ...first, B5: { v: 17 } }).score, 0)
for (const l of [...lessons.slice(1), task]) {
  const a = lab(l),
    map = Object.fromEntries(Object.entries(a.grid).map(([k, v]) => [k, { v }]))
  map.H3 = { f: a.fx }
  assert.equal(assess(l, map).score, 100)
  map.A2 = { v: 'x' }
  assert.equal(assess(l, map).score, 0)
  map.H3.v = a.n
  assert.equal(assess(l, map).score, 0)
}
console.log('2.3 regression checks passed')

const { cellRange, insertReference, markedCells, pilotLesson } = require('./cellPicker.js')
assert.deepEqual(lessons.filter(l => pilotLesson(l.id)).map(l => l.id), lessons.map(l=>l.id))
assert.equal(cellRange('B2','B5'), 'B2:B5')
assert.equal(cellRange('B5','B2'), 'B2:B5')
assert.equal(cellRange('A5','B2'), 'A2:B5')
assert.equal(cellRange('B10','B5'), 'B5:B10')
assert.equal(cellRange('A4','A4'), 'A4')
assert.equal(insertReference('', 0, 0, 'B2').value, '=B2')
assert.equal(insertReference('110', 3, 3, 'B2'), null)
const middle = insertReference('=SUMIFS(,A2:A5,5110,C2:C5,2)', 8, 8, 'B2:B5')
assert.equal(middle.value, '=SUMIFS(B2:B5,A2:A5,5110,C2:C5,2)')
assert.equal(middle.end, 13)
assert.equal(insertReference(middle.value, 13, 13, 'C2:C5', middle).value, '=SUMIFS(C2:C5,A2:A5,5110,C2:C5,2)')
assert.equal(insertReference('=SUM(B2:B4)',5,10,'B2:B5').value, '=SUM(B2:B5)')
assert.equal(markedCells(middle.value,'B4'),0)
assert.equal(markedCells(middle.value,'A5'),1)
assert.equal(markedCells(middle.value,'C2'),2)
assert.equal(markedCells(middle.value,'B6'),undefined)
assert.equal(markedCells('=sum($B$5:$B$10)', 'B9'),0)
assert.equal(markedCells('=IF(A2="C3",B2,0)', 'C3'),undefined)
assert.equal(require('./engine.js').inspect(lab(lessons[1]), middle.value), '')
console.log('Cell selection and range insertion passed')

const { practiceQuestion, quizOptions } = require('./quiz.js')
const pilotChoices = [
  [3720000, 3750000, 3810000, 3900000],
  [125, 165, 235, 245],
  [2, 3, 4, 5],
  [180, 240, 315, 440],
  [2320, 2500, 2600, 2730],
  [37, 65, 95, 155],
  [-5, 0, 5, 750],
  [0, 1, 5, 640],
  [416, 416.67, 417, 420],
  [-90, 90, 890, 2310],
]
const sortedChoices = choices => choices.sort((a, b) => a - b)
const originalChoices = n => sortedChoices([
  n, +(n + 2).toFixed(6), +(n > 1 ? n - 1 : n + 5).toFixed(6), +(n + 10).toFixed(6),
])
for (const lesson of lessons) {
  const item = practiceQuestion(lesson)
  assert.deepEqual(sortedChoices(quizOptions(item)), pilotChoices[lesson.id - 1] || originalChoices(item.n))
  assert.deepEqual(sortedChoices(quizOptions(lesson, true)), originalChoices(lesson.n))
  assert.deepEqual(sortedChoices(quizOptions({...item, lab: {}})), originalChoices(item.n))
}
console.log('Practice choices 1–10, unchanged 11–180, custom questions and final exam passed')

const { workbookTasks } = require('./workbookTasks.js')
const { unzipSync, strFromU8 } = require('fflate')
const { rus } = require('./engine.js')
const keys = [
  [3810000,550,885500,780,108], [165,480,255,460,295], [3,4,2,2,1],
  [315,110,385,150,378], [2500,1095,1070,104,385], [95,4,803,36,600],
  [-5,80,0,-9,60], [640,0,3,660,17], [417,178.57,13900,1,55], [90,-50,635,25,1],
]
const prompts = new Set()
for (const l of lessons.slice(0,10)) {
  const tasks = workbookTasks(l)
  assert.equal(tasks.length,5)
  const files = unzipSync(sheet(l))
  const book = strFromU8(files['xl/workbook.xml'])
  assert.equal((book.match(/<sheet /g)||[]).length,7)
  const exercises = tasks.map((a,i) => {
    prompts.add(a.q)
    assert.ok(book.includes('name="Mustaqil ' + (i+1) + '"'))
    const xml = strFromU8(files['xl/worksheets/sheet'+(i+3)+'.xml'])
    if (a.payments) return first
    assert.match(xml, /<c r="H3" s="[47]"\/>/)
    assert.ok(xml.includes(a.q) && xml.includes(a.hint))
    assert.equal(a.n,keys[l.id-1][i])
    const data = Object.fromEntries(Object.entries(a.grid).map(([key,v]) => [key,{v}]))
    return {...data,H3:{f:a.fx,v:a.n}}
  })
  assert.equal(assess(l,{exercises}).score,100)
  for(const [i,a] of tasks.entries()) {
    const mark = changes => assess(l,{exercises:exercises.map((m,j) => j===i ? {...m,...changes} : m)}).score
    if(a.payments) {
      assert.equal(mark({C5:{}}),80)
      continue
    }
    assert.equal(mark({H3:{f:rus(a.fx)}}),100)
    assert.equal(mark({H3:{}}),80)
    assert.equal(mark({H3:{v:a.n}}),80)
    assert.equal(mark({H3:{f:a.fx,v:a.n+1}}),80)
    assert.equal(mark({A2:{v:-888}}),80)
    if (a.lock) assert.equal(mark({H3:{f:a.fx.replaceAll('$','')}}),80)
  }
}
assert.equal(prompts.size,50)
for (const l of lessons.slice(10)) {
  const tasks=workbookTasks(l)
  assert.equal(tasks.length,5)
  const exercises=tasks.map(a=>({...Object.fromEntries(Object.entries(a.grid).map(([k,v])=>[k,{v}])),H3:{f:a.fx,v:a.n}}))
  const report=assess(l,{exercises})
  assert.equal(report.score,100,l.id+JSON.stringify(report.list.filter(o=>!o.ok)))
  for(const [i,a] of tasks.entries()){
    const original=exercises[i].H3
    exercises[i].H3={}
    assert.equal(assess(l,{exercises}).score,80)
    exercises[i].H3=original
  }
}
console.log('180 Excel files, 900 exercises, partial scores, source checks and formula validation passed')
