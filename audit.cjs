const fs = require('fs')
let src = fs.readFileSync('app.jsx', 'utf8').split('// Browser entry point')[0]
src += `
import {renderToStaticMarkup as render} from 'react-dom/server'
let testPage=0,testStep=0,total=0
for(testPage of [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18]){
 for(let i=1;i<=([2,14].includes(testPage)?180:1);i++){
 db.id=i
 for(testStep=0;testStep<(testPage===14?4:1);testStep++){
 let html=render(<App initialPage={testPage} initialStep={testStep}/>)
 if(!html.includes("HisobLab")||html.includes('undefined')||html.includes('NaN'))throw Error([testPage,i,testStep])
 total++
 }
 }
}
if(total!==916)throw Error('Incomplete audit')
console.log(total,'screen states passed')
const check=require('node:assert/strict')
for (const lesson of lessons) {
  const item=practiceQuestion(lesson)
  const data=lab(lesson)
  const exercise = render(lesson.id === 1 ? <FirstCheck/> : <LessonLab l={lesson}/>)
  const simView = render(lesson.id === 1 ? <Sim l={lesson}/> : <LessonLab l={lesson} practice/>)
  for (const screen of [exercise, simView]) {
    check.equal(screen.includes('data-ref-cell='),lesson.id <= 180)
    check.equal(screen.includes('pick-help'),lesson.id <= 180)
    if (lesson.id === 2) check.ok(screen.includes('data-ref-cell="B5"'))
  }
  if (lesson.id === 1) {
    check.equal(inspect(firstTask,'=SUM(B5:B10)*B2'),'')
    check.ok(inspect(firstTask,'=SUM(B5:B9)*B2'))
  }
  check.ok(exercise.includes('Ishora') && exercise.includes('Yechimni') && !exercise.includes('3 810 000'))
  if (lesson.id !== 1) {
    const task = practiceTask(lesson,data)
    const solution = render(<Walk a={data} task={task}/>)
    check.ok(exercise.includes('Mashq jadvali') && !exercise.includes(task.solution))
    check.ok(solution.includes(task.solution) && solution.includes('Excel formulasi'))
    check.ok(!solution.includes('undefined') && !solution.includes('NaN'))
  }
  check.equal(item.n,data.n)
  check.equal(item.cols.length,data.cols.length)
  check.ok(item.solution && item.hint && /[?.]$/.test(item.q))
  check.ok(!item.q.includes(' • '))
  item.rows.forEach((r,i)=>r.forEach((v,j)=>check.equal(v,data.grid['ABCD'[j]+(i+2)])))
  const options=quizOptions(item)
  check.equal(new Set(options).size,4)
  check.equal(options.filter(n => n === data.n).length,1)
  const q={title:'Dars testi',items:[{...item,options}],i:0,answers:[]}
  const view=render(<Exam q={q}/>)
  check.ok(view.includes('Ishora') && !view.includes(item.solution) && !view.includes('undefined'))
  check.equal((view.match(/<button/g)||[]).length,4)
  if(item.id===23) {
    check.equal(item.n,110)
    check.deepEqual(item.rows,[[45,1],[70,0],[65,1],[30,0]])
    check.equal((view.match(/1 · Qo‘shing/g)||[]).length,2)
    check.equal((view.match(/0 · O‘tkazing/g)||[]).length,2)
  }
  if(item.id===38) check.ok(view.includes('000731'))
  if(item.id===54) check.equal((view.match(/Bo‘sh/g)||[]).length,2)
  for (const correct of [true,false]) {
    const review=render(<Exam q={{...q,i:1,answers:[correct?item.n:options.find(n=>n!==item.n)]}}/>)
    check.ok(review.includes(item.solution) && review.includes(correct?'>100/100<':'>0/100<'))
  }
  const final=render(<Exam q={{title:'Yakuniy imtihon',items:[lesson],i:1,answers:[lesson.n]}}/>)
  check.ok(final.includes('100/100') && !final.includes('quiz-table'))
}
const basics = lessons.slice(0,10)
const lessonSets = basics.flatMap((lesson,i) => {
  const questions = selectQuestions('Dars testi', basics.slice(Math.max(0,i-4), i+1))
  check.equal(questions.length,5)
  check.ok(questions.every(a=>a.id===lesson.id && a.hint && a.basicSet==='lesson'))
  return questions
})
const endExam = selectQuestions('Yakuniy imtihon',[])
check.equal(endExam.length,360)
for (const [m,title] of modules.entries()){
  const group=lessons.filter(l=>l.m===m)
  check.equal(selectQuestions(title,group).length,group.length*2)
}
const fullBank=[]
for(const l of lessons.slice(10)){
  const course=selectQuestions('Dars testi',[l])
  const exams=[selectQuestions(modules[l.m],[l]),selectQuestions('Oraliq sinov',[l]),endExam.filter(a=>a.id===l.id)]
  check.equal(course.length,5)
  for(const e of exams)check.equal(e.length,2)
  const all=course.concat(...exams)
  check.equal(new Set(all.map(a=>a.q)).size,11)
  fullBank.push(...all)
  check.equal(new Set(all.map(a=>JSON.stringify([a.rows,a.n]))).size,11)
  for(const a of all){
    const options=quizOptions(a)
    check.equal(new Set(options.map(v=>quizNumber(a,v))).size,4,l.id+' '+a.q)
    check.equal(options.filter(v=>v===a.n).length,1)
    check.ok(a.solution && a.title && a.rows && !a.q.includes('undefined'))
    const html=render(<Exam q={{title:'Dars testi',items:[{...a,options}],i:0,answers:[]}}/>)
    check.ok(!/NaN|undefined/.test(html) && html.includes('Excel jadvali'))
  }
}
const moduleSet = selectQuestions(modules[0],basics)
const interim = [0,5].flatMap(start => {
  const items=selectQuestions('Oraliq sinov',basics.slice(start,start+5))
  check.equal(items.length,10)
  return items
})
for(const batch of [moduleSet,interim,endExam.slice(0,20)]) {
  check.equal(batch.length,20)
  for(const l of basics)check.equal(batch.filter(a=>a.id===l.id).length,2)
}
const bank=[...lessonSets,...moduleSet,...interim,...endExam.slice(0,20),...selectQuestions('Darajani aniqlash',basics.slice(0,5))]
check.equal(bank.length,115)
check.equal(new Set([...bank,...fullBank].map(a=>a.q)).size,1985)
console.log('All modules: 900 lesson, 360 module, 360 checkpoint, 360 final and 5 placement questions passed')
check.equal(new Set(bank.map(a=>a.q.trim().toLowerCase())).size,115)
for(const a of bank) {
  const final=a.basicSet==='final'
  const options=quizOptions(a,final)
  check.ok(a.solution && a.title && (Number.isFinite(a.n)||typeof a.n==='string'), a.q)
  check.equal(options.length,4)
  check.equal(new Set(options.map(v=>quizNumber(a,v))).size,4,a.q)
  check.equal(options.filter(v=>v===a.n).length,1)
  const q={title:final?'Yakuniy imtihon':'Dars testi',items:[{...a,options}],i:0,answers:[]}
  const html=render(<Exam q={q}/>)
  check.equal((html.match(/<button/g)||[]).length,4)
  check.ok(!/NaN|undefined/.test(html),a.q)
  for(const correct of [true,false]) {
    const review=render(<Exam q={{...q,i:1,answers:[correct?a.n:options.find(v=>v!==a.n)]}}/>)
    check.ok(!/NaN|undefined/.test(review) && review.includes(correct?'>100/100<':'>0/100<'),a.q)
  }
}
for(let end=11;end<=14;end++) {
  const next = selectQuestions('Dars testi',lessons.slice(end-5,end))
  check.equal(next.length,5)
  check.ok(next.every(q=>!bank.some(b=>b.q===q.q)))
}
console.log('Excel basics: 50 course, 20 module, 20 checkpoint, 20 final and 5 entry questions passed')
const custom={id:23,lab:{cols:['A'],grid:{A1:'A',A2:7},fx:'A2',ask:'Yangi savol',work:'Yangi yechim'}}
check.equal(practiceQuestion(custom).q,'Yangi savol')
check.equal(practiceQuestion(custom).flags,false)
check.equal(practiceQuestion(custom).n,7)
console.log(lessons.length,'quiz prompts, grids, scores, reviews and final exam keys passed')

`
global.location = { protocol: 'file:' }
global.localStorage = { getItem: () => null, setItem: () => {} }
global.window = { addEventListener: () => {} }
global.setInterval = () => {}
global.matchMedia = () => ({ matches: false })
global.HERO = 'image.png'
const out = require('esbuild').buildSync({
  stdin: { contents: src, loader: 'jsx', resolveDir: process.cwd() },
  platform: 'node',
  bundle: true,
  write: false,
  nodePaths: [process.env.NODE_PATH || ''],
  define: { 'process.env.NODE_ENV': '"production"' },
})
new Function('require', out.outputFiles[0].text)(require)
