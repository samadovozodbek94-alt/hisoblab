const assert=require('node:assert/strict')
const {lessons,modules}=require('./lessons.js')
const {newExamples,practiceTask}=require('./practice.js')
const {lab,calc,inspect,probes}=require('./engine.js')
const {selectQuestions,previousFinal,finalQuestions}=require('./excelBasics.js')
const {restoreProfile}=require('./custom.js')
const {gradeTest,pack,resume,saveAttempt,historyCSV,cloudCopy,cloudText}=require('./attempts.js')
const {workbookTasks}=require('./workbookTasks.js')
const {quizOptions}=require('./quiz.js')
let count=0
for(const l of lessons){
  const a=lab(l)
  if(l.id>1){
    const opts=newExamples(l,a)
    assert.ok(opts.length,'No example '+l.id)
    for(const v of opts){
      assert.notEqual(a.n,v.n)
      assert.ok(practiceTask(l,v).solution)
    }
  }
  for (const t of workbookTasks(l)){
    if(t.payments)continue
    const changed=probes(t)
    assert.ok(changed.length>=2 && changed.some(b=>b.n!==t.n),'No control data '+l.id+' '+t.fx)
    assert.ok(inspect(t,'=0*COUNTA(A2)+('+t.n+')'),'Accepted constant '+l.id+' '+t.fx)
    assert.equal(inspect(t,'='+t.fx),'')
    count++
  }
}
assert.equal(count,899)
assert.equal(calc(lab(lessons[53]).fx,{...lab(lessons[53]).grid,A3:'Matn'}),3)
assert.equal(calc(workbookTasks(lessons[16])[4].fx,{A2:0,B2:1}),10)
const lookup=lab(lessons[3])
for(const f of ['=VLOOKUP(25,A2:B5,2,FALSE)','=ВПР(25;A2:B5;2;ЛОЖЬ)','=ВПР(25;A2:B5;2;0)'])
  assert.equal(inspect(lookup,f),'')
assert.equal(calc('NETWORKDAYS(DATE(2026,1,5),DATE(2026,1,16),DATE(2026,1,7))',{}),9)
assert.equal(calc('ЧИСТРАБДНИ(A2;A3;B2:B3)',{A2:46027,A3:46038,B2:46028,B3:46029}),8)
assert.throws(()=>calc('NETWORKDAYS(A2,A3,B2,B3)',{}))
assert.throws(()=>calc('ROUND(A2,1,1)',{A2:1}))
const profile={id:2,name:'QA',projects:[null,'loyiha'],scores:{1:100},history:[],days:{},notes:{1:'a'.repeat(410000)},edits:{},stars:[],errors:[]}
const old=JSON.stringify(profile)
for(const malformed of [{history:[null]},{history:[{id:1,info:'x',n:55,date:'2026-02-30'}]},{days:{bad:22}},{stars:[{}]},{notes:{1:{}}},{projects:[{}]},{edits:{1:null}},{examState:{i:2,items:[]}}, {quizMistakes:[null]},{finalAnswers:['bad']}])
  assert.throws(()=>restoreProfile({...profile,...malformed}))
assert.equal(JSON.stringify(profile),old)
const extra={...lessons[1],scopes:['lesson','module','checkpoint','final'],revision:crypto.randomUUID()}
const catalog={'exam:2':extra}
const basic=lessons.slice(0,10)
assert.equal(selectQuestions('Dars testi',[basic[1]],catalog).length,6)
assert.equal(selectQuestions(modules[0],basic,catalog).length,21)
assert.equal(selectQuestions('Oraliq sinov',basic.slice(0,5),catalog).length,11)
assert.equal(selectQuestions('Dars testi',[basic[2]],catalog).length,5)
assert.equal(selectQuestions('Dars testi',[basic[1]],{'exam:2':{...extra,scopes:['final']}}).length,5)
const extended=[...basic,{...lessons[0],id:181}]
assert.equal(selectQuestions(modules[0],extended).length,21)
assert.equal(selectQuestions(modules[0],extended).at(-1).id,181)
const title='Yakuniy imtihon', revised=selectQuestions(title,[],catalog)
assert.equal(revised.length,361)
for(const group of [lessons,previousFinal(),finalQuestions(),revised]){
  const items=group.map(x=>({...x,options:quizOptions(x,true)}))
  const q={title,i:25,items,answers:items.slice(0,25).map(x=>x.options[1])}
  const b=restoreProfile({...profile,examState:q})
  const saved=JSON.stringify(b)
  assert.ok(Buffer.byteLength(saved)<450000)
  assert.ok(!b.examState.items)
  const copy=resume(JSON.parse(saved).examState)
  assert.deepEqual(copy.answers,q.answers)
  assert.deepEqual(copy.items.map(x=>x.options),q.items.map(x=>x.options))
  assert.throws(()=>resume({...b.examState,order:'4444'+b.examState.order.slice(4)}))
}
const items=finalQuestions(),answers=items.map(x=>x.n)
assert.equal(gradeTest(items,answers.slice(0,287)).passed,false)
assert.equal(gradeTest(items,answers.slice(0,287)).score,79.72)
assert.equal(gradeTest(items,answers.slice(0,288)).passed,true)
const q={title,items}
saveAttempt(profile,'2026-12-25',q,items.map(x=>x.wrong[0]),0)
assert.equal(profile.quizMistakes[0].missed.length,360)
assert.equal(profile.history[0].id,null)
const blob=cloudCopy(JSON.stringify(profile))
assert.ok(blob.archive23 && Buffer.byteLength(JSON.stringify(blob))<=550000)
assert.deepEqual(restoreProfile(JSON.parse(cloudText(JSON.stringify(blob)))),JSON.parse(JSON.stringify(profile)))
saveAttempt(profile,'2026-12-25',q,answers,100)
assert.equal(profile.quizMistakes.length,0)
assert.equal(profile.history[0].attempt,2)
assert.equal(profile.history[1].wrong.length,360)
assert.ok(historyCSV(profile).includes('Xato savollar'))
console.log('2.3 PASS: all 9 audit items, 899 invariant responses rejected, 180 lessons, profile validation, versioned exam, compact backup, CSV and mistakes')
