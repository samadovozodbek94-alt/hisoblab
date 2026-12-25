import {pack,resume,isValue,validQuestion} from './attempts.js'
import { calc, eng, rus } from './engine.js'
import { modules } from './lessons.js'
import { labs } from './course.js'
export const hasPractice = (l) => !!(l.lab || labs[l.id - 1])
export const validId = (id) => Number.isSafeInteger(id) && id > 0
export const validLesson = (l) =>
  !!l &&
  typeof l.title === 'string' &&
  l.title.trim() &&
  typeof l.q === 'string' &&
  typeof l.tip === 'string' &&
  typeof l.formula === 'string' &&
  Number.isFinite(l.n) &&
  !!modules[l.m]
export function prepareLesson(item) {
  const { practiceQuestion = '', practiceRows = '', practiceFormula = '', lab: old, ...base } = item
  const l = { ...base, n: Number(base.n), m: base.m ?? 14 }
  if (!validLesson(l) || !l.q.trim() || base.n === '')
    throw Error('Dars nomi, savol va sonli javobni tekshiring.')
  if (![practiceQuestion, practiceRows, practiceFormula].some((x) => x.trim())) return l
  if (!practiceQuestion.trim() || !practiceFormula.trim())
    throw Error('Mashq savoli va nazorat formulasini to‘ldiring.')
  const [cols, ...rows] = practiceRows
    .trim()
    .split(/\r?\n/)
    .map((line) => line.split(/[|\t]/).map((s) => s.trim()))
  if (
    !rows.length ||
    rows.length > 8 ||
    cols.length > 4 ||
    cols.some((s) => !s) ||
    rows.some((r) => r.length !== cols.length)
  )
    throw Error('Sarlavha va 1–8 qator kiriting. Har qatorda bir xil miqdorda 1–4 ustun bo‘lsin.')
  const grid = {}
  ;[cols, ...rows].forEach((r, i) =>
    r.forEach((v, j) => {
      grid['ABCD'[j] + (i + 1)] = i && /^-?(0|[1-9]\d*)(\.\d+)?$/.test(v) ? Number(v) : v
    }),
  )
  const fx = eng(practiceFormula.trim().replace(/^=/, ''))
  if (!/\b[A-D]\$?[2-9]\b/.test(fx.replace(/"[^"]*"/g, '')))
    throw Error('Formulada jadval katagiga havola bo‘lsin.')
  calc(fx, grid)
  return {
    ...l,
    practiceQuestion,
    practiceRows,
    practiceFormula,
    lab: {
      cols,
      grid,
      fx,
      ask: practiceQuestion,
      why: l.tip,
      work: l.tip,
      challenge: 'Manba qiymatini o‘zgartirib, natijani solishtiring.',
    },
  }
}
export function restoreProfile(input) {
  const obj = v=>v!==null && typeof v==='object' && !Array.isArray(v)
  const check=(ok,where)=>{if(!ok)throw Error('Zaxirada xato — '+where+'. Joriy profil saqlandi.')}
  const text=v=>typeof v==='string'
  const score=n=>Number.isFinite(n)&&n>=0&&n<=100
  const day=s=>text(s)&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
  check(obj(input),'profil')
  const t={...input}
  check(text(t.name)&&validId(t.id),'ism yoki dars raqami')
  check(t.step===undefined||[0,1,2,3].includes(t.step),'dars bosqichi')
  check(t.ver===undefined||['2016','2019','2021','365'].includes(t.ver),'Excel versiyasi')
  check(t.theme===undefined||['auto','dark','light'].includes(t.theme),'ko‘rinish')
  for(const k of ['started','free','publicRank'])check(t[k]===undefined||typeof t[k]==='boolean',k)
  for(const k of ['history','errors','stars','projects'])check(Array.isArray(t[k]),k)
  for(const k of ['errors','stars'])check(t[k].every(validId),k+' darslari')
  t.projects.forEach((v,i)=>check(v===null||text(v),'loyiha '+(i+1)))
  for(const k of ['scores','notes','days','edits'])check(obj(t[k]),k)
  for(const [d,v] of Object.entries(t.days))check(day(d)&&Number.isSafeInteger(v)&&v>=0,'kalendar '+d)
  for(const k of ['scores','notes','edits'])
    for(const [id,v] of Object.entries(t[k])){
      check(validId(+id)&&String(+id)===id,k+' raqami')
      if(k==='edits')check(validLesson(v)&&Number.isInteger(v.m)&&['practiceQuestion','practiceRows','practiceFormula'].every(f=>v[f]===undefined||text(v[f])),id+'-dars')
      else check(k==='scores'?score(v):text(v),k+' '+id)
    }
  t.edits=Object.fromEntries(Object.entries(t.edits).map(([id,l])=>[id,prepareLesson({...l,id:+id})]))
  t.history.forEach((a,i)=>{
    const loc='tarix, '+(i+1)+'-yozuv'
    check(obj(a)&&day(a.date)&&score(a.n)&&text(a.info)&&(validId(a.id)||(a.id===null&&['entry','module','checkpoint','final'].includes(a.kind))),loc)
    for(const k of ['topic','scope','kind'])check(a[k]===undefined||text(a[k]),loc)
    for(const k of ['total','attempt'])check(a[k]===undefined||validId(a[k]),loc)
    for(const k of ['wrong','mistakes'])check(a[k]===undefined||(Array.isArray(a[k])&&a[k].every(validId)),loc)
    if(a.wrong)check(a.total&&a.wrong.every(n=>n<=a.total)&&a.wrong.length===a.mistakes?.length,loc)
  })
  if(t.attempts!==undefined)check(obj(t.attempts)&&Object.values(t.attempts).every(validId),'urinishlar')
  if(t.quizMistakes!==undefined){
    check(Array.isArray(t.quizMistakes),'xatolar daftari')
    t.quizMistakes.forEach((g,i)=>check(obj(g)&&[g.scope,g.type,g.topic].every(text)&&Array.isArray(g.missed)&&g.missed.every(x=>
      obj(x)&&validId(x.pos)&&validId(x.id)&&isValue(x.answer)&&validQuestion(x.item)&&x.item.id===x.id),'xatolar daftari '+(i+1)))
  }
  if(t.cert!=null)check(obj(t.cert)&&text(t.cert.id)&&score(t.cert.grade)&&text(t.cert.person)&&Number.isFinite(t.cert.created),'sertifikat')
  if(t.examState!=null)t.examState=pack(resume(t.examState))
  if(t.finalRefs!==undefined)check(Array.isArray(t.finalRefs)&&t.finalRefs.every(v=>text(v)&&/^[a-f0-9-]{36}$/.test(v)),'imtihon versiyasi')
  if(t.finalAnswers!=null)check(Array.isArray(t.finalAnswers)&&t.finalAnswers.every(isValue)&&
    (t.finalRefs?.length?t.finalAnswers.length===360+t.finalRefs.length:[180,190,360].includes(t.finalAnswers.length)),'yakuniy javoblar')
  return t
}
export function moduleLessons(list, m) {
  return list.filter((l) => l.m === m)
}
export const matches = (l, text) =>
  [l.title, modules[l.m], l.tip, l.formula, eng(l.formula), rus(eng(l.formula))]
    .join(' ')
    .toLowerCase()
    .includes(text.trim().toLowerCase())
export function cycleRef(text, pos) {
  for (const m of text.matchAll(/(?<![A-Za-z0-9_])(\$?)([A-Za-z]{1,3})(\$?)(\d+)\b/g)) {
    const [s, c, col, r, n] = m,
      end = m.index + s.length
    if (pos < m.index || pos > end) continue
    const replacement = (!c ? '$' : '') + col.toUpperCase() + (c === r ? '$' : '') + n
    return [text.slice(0, m.index) + replacement + text.slice(end), m.index + replacement.length]
  }
  return [text, pos]
}
