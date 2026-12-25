const fs=require('node:fs')
global.EXCEL=fs.readFileSync('day1.xlsx').toString('base64')
const {lessons,modules}=require('./lessons.js'),{sheet}=require('./excel.js'),{workbookTasks}=require('./workbookTasks.js'),{lab,variants,trace}=require('./engine.js'),{practiceTask,newExamples}=require('./practice.js')
const rows=[['Dars','Modul','Mavzu','Namuna','Namuna izohi','Mustaqil mashq','Hisoblash qadamlari','Natija','Sinov variantlari','Qo‘shimcha mashq','Yangi misollar','Excel mashqlari']]
for(const l of lessons){
 const dir='Excel/'+String(l.m+1).padStart(2,'0')+'-bob/'
 fs.mkdirSync(dir,{recursive:true})
 fs.writeFileSync(dir+String(l.id).padStart(3,'0')+'-dars.xlsx',sheet(l))
 const a=lab(l),task=practiceTask(l,a)
 rows.push([l.id,modules[l.m],l.title,l.q,a.work,task.q,trace(a).join(' | '),a.n,variants(a).length,task.extra,l.id===1?'Tasodifiy':newExamples(l,a).length,workbookTasks(l).length])
}
fs.writeFileSync('Darslar_auditi.csv','\ufeff'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n'))
