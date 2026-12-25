import assert from 'node:assert/strict'
import {pairs,translate} from './formula-kit.mjs'
import {assignment,makeReport,summarize} from './cohort.mjs'
assert.equal(pairs.length,42)
for (const [ru,en] of pairs) {
 const x='='+en+'(A2,B3)'
 assert.equal(translate(x),'='+ru+'(A2;B3)')
 assert.equal(translate(translate(x),'ru'),x)
}
for(const f of ['=SUMIF(A2:A4,"A,B",B2:B4)','=IF($B$2>0,ROUND(B2*1.25,2),FALSE)',"=SUM('Jan, 1'!A2,5.1)",'=IF(TRUE,"a""b,c","x")']){
 assert.equal(translate(translate(f),'ru'),f)
}
assert.equal(translate('=сумм(1,5;2,5)','ru'),'=SUM(1.5,2.5)')
for(const [f,code] of [['SUM(2)','start'],['=IF("a)','quote'],['=SUM(A2','bracket'],['=1)','bracket'],['=SUM(A1;B1)','separator'],['=NEW(A1)','function'],['={1,2}','unsupported']]){
 assert.throws(()=>translate(f),e=>e.code===code)
}
const a=assignment('LAB-01',1,5), day='2026-12-25'
const profile={name:'private',notes:{1:'private'},scores:{1:80,2:79,3:100,6:100},days:{[day]:2,'2026-11-26':2,'2026-11-25':3},history:[{kind:'practice',id:2},{kind:'practice',id:6}]}
const r=makeReport(profile,a,'A1',day)
assert.ok(!JSON.stringify(r).includes('private'))
assert.deepEqual(summarize([r,makeReport({},a,'A2',day)],a,day),{profiles:2,daily:1,monthly:1,returning:1,passed:2,practice:1})
assert.throws(()=>assignment('AB',0,6))
assert.throws(()=>assignment('AB',6,1))
assert.throws(()=>makeReport({},a,'Real Name',day))
assert.throws(()=>summarize([r,r],a,day))
for(const x of [{passed:6},{passed:-1},{practice:301},{group:'AB'},{today:'yes'},{activeDays:0},{first:2},{asOf:'2026-12-24'},{tag:'unknown'}])assert.throws(()=>summarize([{...r,...x}],a,day))
console.log('42 translation pairs, quoting, decimals, diagnostics, privacy and classroom checks passed')
