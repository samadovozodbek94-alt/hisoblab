import {finalQuestions, previousFinal, questionKind} from './excelBasics.js'
import {lessons} from './lessons.js'
export const finalTitle='Yakuniy imtihon'
export const isValue=x=>typeof x==='string'||Number.isFinite(x)
const assert=(ok,field='imtihon')=>{if(!ok)throw Error('Zaxirada xato — '+field+'.')}
let cache
const template=size=>size===180?lessons:size===190?previousFinal():size===360?(cache??=finalQuestions()):null
export function gradeTest(items,answers){
  const correct=items.reduce((n,x,i)=>n+Number(x.n===answers[i]),0)
  return {correct,passed:correct*5>=items.length*4,score:Math.floor(10000*correct/items.length)/100}
}
export function validQuestion(a){
  return a && Number.isSafeInteger(a.id)&&a.id>0&&typeof a.title==='string'&&typeof a.q==='string'&&isValue(a.n)
    && ['tip','formula','hint','solution','unit','basicSet'].every(k=>a[k]==null||typeof a[k]==='string')
    && (!a.rows || (Array.isArray(a.cols)&&a.cols.every(t=>typeof t==='string')&&Array.isArray(a.rows)&&a.rows.every(r=>Array.isArray(r)&&r.every(v=>v==null||isValue(v)))))
}
function validOptions(v,a){
  return Array.isArray(v)&&v.length===4&&v.every(isValue)&&new Set(v).size===4&&v.includes(a.n)
}
// The standard question order is fixed by version. Store only the display
// permutations, response indexes and snapshots of administrator additions.
export function pack(q){
  const size=q.items.filter(x=>!x?.extra).length,base=template(size)
  assert(base && Number.isInteger(q.i)&&q.i>=0&&q.i<q.items.length&&Array.isArray(q.answers)&&q.answers.length===q.i)
  const saved={v:23,size,i:q.i,order:'',picked:'',extras:[],overrides:{}}
  q.items.forEach((a,i)=>{
    assert(validQuestion(a)&&validOptions(a.options,a),'savol '+(i+1))
    if(i<size){
      const b=base[i]
      assert(b.id===a.id && b.n===a.n,'savol kaliti '+(i+1))
      const normal=[b.n,...(b.wrong||[])]
      if(b.q===a.q && a.options.every(x=>normal.includes(x)))saved.order+=a.options.map(x=>normal.indexOf(x)).join('')
      else {saved.order+='0123';saved.overrides[i]={q:a.q,options:a.options,formula:a.formula,solution:a.solution}}
    }else saved.extras.push(a)
    if(i<q.i){
      const p=a.options.indexOf(q.answers[i])
      assert(p>=0,'javob '+(i+1))
      saved.picked+=String(p)
    }
  })
  return saved
}
export function resume(s){
  if(Array.isArray(s?.items)){
    assert(s.title===finalTitle)
    return resume(pack(s))
  }
  const base=template(s?.size)
  assert(s?.v===23&&base&&typeof s.order==='string'&&s.order.length===base.length*4&&
    typeof s.picked==='string'&&/^[0-3]*$/.test(s.picked)&&Number.isInteger(s.i)&&s.picked.length===s.i&&
    Array.isArray(s.extras)&&s.i<base.length+s.extras.length&&s.overrides&&typeof s.overrides==='object'&&!Array.isArray(s.overrides))
  assert((s.size===360||!s.extras.length)&&Object.keys(s.overrides).every(k=>/^(0|[1-9]\d*)$/.test(k)&&+k<s.size&&s.overrides[k]?.options),'imtihon tartibi')
  const items=base.map((a,i)=>{
    const seq=s.order.slice(i*4,i*4+4)
    assert([...seq].sort().join('')==='0123','variantlar '+(i+1))
    const opts=[a.n,...(a.wrong||[])]
    const o=s.overrides[i]
    const item=o?{...a,q:o.q,formula:o.formula,solution:o.solution,options:o.options}:{...a,options:[...seq].map(n=>opts[n])}
    assert(validQuestion(item)&&validOptions(item.options,item),'savol '+(i+1))
    return item
  })
  let previous=0
  for(const x of s.extras){
    assert(validQuestion(x)&&validOptions(x.options,x)&&x.extra===true&&typeof x.revision==='string'&&/^[a-f0-9-]{36}$/.test(x.revision),'qo‘shimcha savol')
    assert(x.id>previous,'qo‘shimcha savollar tartibi')
    previous=x.id
    items.push(x)
  }
  return {title:finalTitle,items,i:s.i,answers:[...s.picked].map((p,i)=>items[i].options[p])}
}
export function topicOf(q){
  const kind=questionKind(q.title),ids=q.items.filter(x=>!x.extra).map(x=>x.id)
  if(kind==='lesson')return q.items.filter(a=>!a.extra).at(-1).title
  if(kind==='checkpoint')return ids[0]+'–'+ids.at(-1)+'-darslar'
  if(kind==='entry')return 'Kirish testi'
  if(kind==='final')return 'Butun kurs'
  return q.title
}
const types={lesson:'Dars testi',entry:'Kirish testi',final:finalTitle,module:'Modul imtihoni',checkpoint:'Oraliq sinov',practice:'Mashq'}
export function saveAttempt(db,date,q,answers,score){
  const kind=questionKind(q.title),topic=topicOf(q)
  const id=kind==='lesson'?q.items.filter(a=>!a.extra).at(-1).id:null
  const missed=[]
  q.items.forEach((item,i)=>{
    if(item.n===answers[i])return
    const {options,wrong,lab,...a}=item
    missed.push({pos:i+1,id:item.id,answer:answers[i],item:a})
  })
  const scope=kind+'|'+(id||topic)
  db.quizMistakes=(db.quizMistakes||[]).filter(x=>x.scope!==scope)
  if(missed.length)db.quizMistakes.unshift({scope,topic,type:types[kind],missed})
  addHistory(db,{id,date,n:score,info:types[kind],kind,topic,scope,total:q.items.length,
    wrong:missed.map(m=>m.pos),mistakes:missed.map(m=>m.id)})
}
export function addHistory(db,item){
  db.attempts??={}
  item.attempt=(db.attempts[item.scope]||0)+1
  db.attempts[item.scope]=item.attempt
  db.history.unshift(item)
  db.history.length=Math.min(300,db.history.length)
}
export function historyCSV(db){
  const cell=v=>{
    let s=String(v??'')
    if(/^\s*[=+@-]/.test(s))s="'"+s
    return '"'+s.replaceAll('"','""')+'"'
  }
  const rows=db.history.map(x=>[x.date,x.id,x.n,x.info,x.topic,x.attempt,x.total,x.wrong?.join(', '),x.mistakes?.join(', ')])
  return '\ufeffSana;Dars;Ball;Turi;Mavzu;Urinish;Savollar;Xato savollar;Xato darslar\r\n'+rows.map(r=>r.map(cell).join(';')).join('\r\n')
}

// Compress long notes and feedback only when a full profile nears the
// transport limit. Keep server-side progress and marks directly readable.
import { gzipSync,gunzipSync,strToU8,strFromU8 } from 'fflate'
export function cloudCopy(local){
  const doc=JSON.parse(local)
  if(strToU8(local).length<=500000)return doc
  const {name,publicRank,scores}=doc
  const bytes=gzipSync(strToU8(local))
  let bin=''
  for(let i=0;i<bytes.length;i+=8192)bin+=String.fromCharCode(...bytes.subarray(i,i+8192))
  const data={name,publicRank,scores,notes:{},history:[],archive23:btoa(bin)}
  if(strToU8(JSON.stringify(data)).length>550000)throw Error('Profil siqilgandan keyin ham katta. JSON nusxasini saqlang.')
  return data
}
export function cloudText(data){
  if(!data)return data
  const doc=JSON.parse(data)
  if(!doc.archive23)return data
  const bytes=Uint8Array.from(atob(doc.archive23),x=>x.charCodeAt(0))
  if(bytes.length<18||new DataView(bytes.buffer).getUint32(bytes.length-4,true)>12e6)throw Error('Bulut arxivi mos emas.')
  return strFromU8(gunzipSync(bytes))
}
