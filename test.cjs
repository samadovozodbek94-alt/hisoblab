const fs = require('node:fs')
const assert = require('node:assert/strict')
global.EXCEL = fs.readFileSync('day1.xlsx').toString('base64')
const { sheet, assess } = require('./excel.js')
const { lessons } = require('./lessons.js')
const { lab, rus, calc, variants } = require('./engine.js')
const { unzipSync } = require('fflate')
let n = 0
for (const l of lessons) {
  const a = lab(l),
    m = Object.fromEntries(Object.entries(a.grid).map(([k, v]) => [k, { v }]))
  assert.equal(calc(rus(a.fx), a.grid), a.n)
  if (l.id !== 1) {
    assert.equal(assess(l, { ...m, H3: { f: a.fx } }).score, 100)
    assert(assess(l, { ...m, H3: { f: '1+2' } }).score < 80)
  }
  n += variants(a).length
  const files = unzipSync(sheet(l))
  for (const k of ['workbook', 'worksheets/sheet1', 'worksheets/sheet2', 'worksheets/sheet3'])
    assert(files['xl/' + k + '.xml'])
}
assert.equal(lessons.length, 180)
console.log(lessons.length, 'lessons,', n, 'formula variants')

const { practiceTask, newExamples, paymentTotal, checkNumber } = require('./practice.js')
const { strFromU8 } = require('fflate')
assert.equal(paymentTotal,3810000)
assert(checkNumber('3 810 000',paymentTotal))
assert(checkNumber('−10',-10))
assert(checkNumber('29,1',29.1))
assert(checkNumber('20%',20,'%'))
assert(!checkNumber('%',0,'%'))
assert(!checkNumber('20%',20))
assert(!checkNumber('  ',0))
let examples = 0
for (const l of lessons.slice(1)) {
  const base=lab(l)
  const initial=practiceTask(l,base)
  const workbook = strFromU8(unzipSync(sheet(l))['xl/worksheets/sheet3.xml'])
  for (const text of (l.id <= 10 ? [initial.q,initial.hint] : [require('./workbookTasks.js').workbookTasks(l)[0].q])) {
    assert.ok(workbook.includes(text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')), l.id + ' workbook')
  }
  for (const a of [base,...newExamples(l,base)]) {
    const task=practiceTask(l,a)
    assert.ok(task.hint && task.q && task.solution && !/undefined|NaN/.test(task.solution),l.id + ' explanation')
    assert.equal(task.n,calc(a.fx,a.grid))
    task.rows.forEach((row,i)=>row.forEach((v,j)=>assert.equal(v,a.grid['ABCD'[j]+(i+2)])))
    if(l.id===23){
      assert.ok(task.rows.every(r=>r[1]===1 || r[1]===0))
      const values=task.rows.filter(r=>r[1]===1).map(r=>r[0])
      assert.equal(values.reduce((a,b)=>a+b),a.n)
      assert.ok(task.solution.includes(values.join(' + ')+' = '+a.n))
    }
    if(a.change) {
      assert.ok(task.solution.replaceAll(/\s/g,'').replaceAll('−','-').includes(String(a.n)), l.id + ' active answer')
      if (l.id===174) assert.ok(task.solution.includes('− 560 +'))
      if (l.id===55 || l.id===94) assert.equal(a.grid.B3, l.id===55 ? a.grid.B4 : a.grid.B2)
      examples++
    }
  }
}
console.log('Practice workbooks, numeric answers and', examples, 'interactive examples passed')
