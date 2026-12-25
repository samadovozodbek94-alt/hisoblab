import { DatabaseSync } from 'node:sqlite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const db = new DatabaseSync(':memory:')
for (let file of fs.readdirSync('drizzle').sort()) db.exec(fs.readFileSync('drizzle/' + file, 'utf8'))
const wrap = (sql, v = []) => ({
  bind: (...b) => wrap(sql, b),
  first: () => db.prepare(sql).get(...v) ?? null,
  all: () => ({ results: db.prepare(sql).all(...v) }),
  run: () => ({ meta: db.prepare(sql).run(...v) }),
})
const worker = (
  await import('data:text/javascript;base64,' + fs.readFileSync('dist/server/index.js').toString('base64'))
).default
const admin = crypto.randomUUID(),
  env = {
    ADMIN_DIGEST: Buffer.from(await crypto.subtle.digest('SHA-256', Buffer.from(admin))).toString('hex'),
    DB: { prepare: wrap, batch: (s) => s.map((k) => k.run()) },
  }
let key = crypto.randomUUID() + crypto.randomUUID(),
  rev = 0
async function call(p, body, auth = '', expected = 200) {
  const b = body ? JSON.stringify(body) : undefined,
    req = new Request('https://test/api/' + p, {
      method: b ? 'POST' : 'GET',
      body: b,
      headers: {
        Origin: 'https://test',
        'Content-Length': String(b?.length || 0),
        'X-Admin': auth,
        'X-HL': key,
        'X-Revision': rev,
      },
    })
  const r = await worker.fetch(req, env)
  assert.equal(r.status, expected, p + ' ' + r.status)
  return r.json()
}
let d = { name: 'Test', history: [], scores: {}, notes: {}, publicRank: true }
await call('data', d)
await call('data', d, '', 409)
assert.equal((await call('data')).rev, 1)
await call('admin', null, '', 403)
let user = (await call('admin', null, admin)).people[0]
await call('admin', { action: 'save', id: 'announcement', value: 'Test' }, admin)
assert.equal((await call('catalog')).announcement, 'Test')
await call('admin', { action: 'lock', id: user.id, value: true }, admin)
await call('data', null, '', 403)
await call('admin', { action: 'lock', id: user.id, value: false }, admin)
let answers = (await import('./lessons.js')).lessons.map((l) => l.n)
await call('exam', { answers }, '', 400)
rev = 1
answers.forEach((_, i) => (d.scores[i + 1] = 100))
await call('data', d)
const cert = await call('exam', { answers })
assert.equal((await call('cert/' + cert.id)).grade, 100)
assert.equal((await call('leaders'))[0].points, 100)
const revised = (await import('./excelBasics.js')).finalQuestions().map(item => item.n)
assert.equal(revised.length,360)
const oldKeys=(await import('./excelBasics.js')).previousFinal().map(item=>item.n)
assert.equal(oldKeys.length,190)
assert.equal((await call('exam',{answers:oldKeys,rankingOnly:true})).score,100)
assert.equal((await call('exam', { answers: revised })).grade, 100)
assert.equal((await call('exam', { answers: revised, rankingOnly:true })).score, 100)
assert.equal((await call('exam', { answers: revised.map((a,i)=> i<36 ? null : a), rankingOnly:true })).score, 90)
await call('admin', { action: 'revoke', id: cert.id }, admin)
assert.equal(await call('cert/' + cert.id), null)
console.log('OK')
// Both the interface and registry must enforce an unrounded 80% threshold.
const partial=n=>revised.map((x,i)=>i<n?x:null)
assert.equal((await call('exam',{answers:partial(287)},'',400)).score,79.72)
assert.equal((await call('exam',{answers:partial(288)})).grade,80)
const saveExam=async n=>{
  const value={title:'Misol',q:'Jami qancha?',n,tip:'Qo‘shing',formula:'=1+2',scopes:['final','lesson']}
  await call('admin',{action:'save',id:'exam:2',value},admin)
  return (await call('catalog'))['exam:2'].revision
}
const version1=await saveExam(3),version2=await saveExam(4)
assert.notEqual(version1,version2)
const examWith=(ref,x)=>call('exam',{answers:[...revised,x],refs:[ref],rankingOnly:true})
assert.equal((await examWith(version1,3)).score,100)
assert.ok((await examWith(version2,3)).score<100)
await call('admin',{action:'delete',id:'exam:2'},admin)
assert.equal((await examWith(version2,4)).score,100)
await call('exam',{answers:[...revised,3]},'',400)
console.log('PASS: strict cutoff, versioned additions and archived attempts')
