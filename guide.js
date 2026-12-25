import {studio} from './studio.js'
import {lab,rus} from './engine.js'
const flow=[
'Excelda yangi varaq oching. Har bir maydon sarlavhasini birinchi qatorga, qiymatlarni ikkinchi qatordan boshlab joylang. H3 ni natija uchun ajrating.',
'Вставка функции orqali amalni tanlang. Funksiya oynasida oraliqni belgilab, shartlarni kiriting. Qo‘shtirnoq ichidagi mezon matn sifatida o‘qiladi.',
'Avval kalit ustunini ko‘ring. Kalit yagona ekanini tekshiring. Natija ustuni bilan bir xil miqdordagi satrni belgilang.',
'Данные menyusida import turini tanlang. Kodlarni matn, sanalarni haqiqiy sana sifatida saqlang. Natija katagiga Числовой formatini bering.',
'Manba nusxasini yarating. Birinchi qatorni sarlavha qilib butun oraliqni belgilang. Quyidagi amalni nusxada bajaring.',
'Ctrl+T bilan jadval yarating. Вставка → Сводная таблица → Новый лист. Toifa yoki davrni Строки ga, sonni Значения ga torting. Hisob turi Сумма bo‘lsin.',
'Har bir operatsiyani hujjat, sana va summaga ajrating. Bitta davrni tanlab, boshlang‘ich qoldiqni davr aylanmasidan alohida tuting.',
'1C da davr va tashkilotni belgilang. Hisobotni shakllantiring, Excel formatida alohida nusxa saqlang. Ushbu mashqda shartli eksportdan foydalaning.',
'Excel → Данные → Из таблицы yoki Из таблицы/диапазона. Birinchi qator sarlavha ekanini tasdiqlang. Kodni matn, summani son deb belgilang. Shakllantirishni Power Query muharririda bajaring.',
'Ctrl+T → Power Pivot → Добавить в модель данных. Jadval va ustunlarni misoldagi nomlarga moslang. O‘lchovni hisoblash maydoniga kiriting, natijani Pivotga torting.',
'Power BI Desktop → Получить данные → Excel. Manbani belgilang. Преобразовать данные ichida turlarni sozlang, Закрыть и применить ni bosing. Maydonni vizualning mos bo‘limiga torting.',
'Faqat o‘zingiz yaratgan bo‘sh XLSM nusxasini oching. Alt+F11 → Insert → Module. Sub Mashq() va End Sub orasiga kod yozing. F8 bilan qadamlang, Ctrl+G bilan Immediate oynasini oching.',
'SQLite muhitida quyidagi sinov jadvalini tayyorlang. So‘rovni ishga tushiring. Avval natija ustunlarini, keyin yozuvlar soni va summalarni tekshiring.',
'Narx, hajm va stavkalarni alohida kataklarga kiriting. Natijani parametr kataklariga bog‘lang. Vaqt davri va pul birligini bir xil saqlang.',
'Manba, Hisob va Hisobot varaqlarini yarating. Manba o‘zgarishsiz tursin. Hisobda formulalar, Hisobotda rahbar ko‘radigan ko‘rsatkich va izoh bo‘lsin.'
]
const end=[
'Formulani bir qator pastga torting. O‘zgarmas qiymatlar siljisa F4 bilan kerakli qismni mahkamlang.',
'Bitta qiymatni o‘zgartiring va yangi jami qaysi satr hisobidan o‘zgarganini izohlang.',
'Topilmagan kalit va ikki marta takrorlangan kalitni alohida sinang. Faqat birinchi moslik qaytishi mumkin.',
'Matnning asl ko‘rinishini ham saqlang. Eksportdan keyin nollar va sanalarning turi buzilmaganini ko‘ring.',
'Manba satrlar sonini oldin va keyin yozing. Filtr yashirgan satrlar o‘chirilmagan bo‘lishi kerak.',
'Обновить все tugmasini bosing. Umumiy natijani asl manbaga qaytib solishtiring. Qiymat o‘rnida satrlar soni chiqsa, manba turini tekshiring.',
'Harakatni teskari hisob bilan tasdiqlang. Tafovut bo‘lsa operatsiya qaysi davrga tegishli ekanini va ishorasini tekshiring.',
'Asl 1C jami bilan solishtiring. Oraliq jamilar va yakuniy satrlarni tafsilotlar bilan qo‘shib yubormang.',
'Закрыть и загрузить bilan natijani alohida varaqqa chiqaring. Manbaga yangi satr kiriting, Обновить все ni bosing. Applied Steps dagi birinchi farqli qadamni aniqlang.',
'Filtr qo‘yib, natijani oddiy Excel nazorat hisobi bilan yarashtiring. Mos kelmasa aloqaning bir tomonida dublikat borligini tekshiring.',
'Barcha filtrlarni tozalang va nazorat summasini yozing. Bitta hududni tanlang. Ko‘rsatkich o‘zgarmasa model aloqasi yoki vizual ta’sirni tekshiring.',
'F8 bilan har bir qadamdan oldin va keyin qiymatni solishtiring. Ikkinchi ishga tushirish avvalgi natijani takror qo‘shmasin.',
'Natijani kichik jadvalda qo‘lda sanang. ID va satrlar sonini aralashtirmang. Mos kelmaydigan bitta yozuvni ham sinang.',
'Natijani bazaviy holat sifatida yozing. Faqat bitta kirish sonini o‘zgartiring va og‘ish sababini tushuntiring.',
'Yangi davr ma’lumoti bilan qayta sinang. Portfolio uchun natija, og‘ish sababi va tavsiyani yozing. Shaxsiy ma’lumotlarni olib tashlang.'
]
const sql=['1,2,3,4,5,6,7','90,120,130','15,60,20','70,90,10','1,1,2,4','A,A,B,B,B,C','A,B,C','1,1,2,3','1,2,3,4','30,0,40,0']
const vba=['Range("A1").Value = 15','Range("A1").Value = 8 ^ 2','Cells(3,2).Value = 45','Dim n As Long\nn = 12\nn = n + 5\nDebug.Print n','Dim qarz As Long, ortiq As Long\nqarz = 120\nIf qarz > 100 Then ortiq = qarz - 100\nDebug.Print ortiq','Dim i As Long, s As Long\nFor i = 2 To 6\n  s = s + i\nNext i\nDebug.Print s','Debug.Print Cells(Rows.Count,1).End(xlUp).Row','Debug.Print Application.WorksheetFunction.Sum(Range("A1:A3"))','Debug.Print Range("A3").Offset(4,0).Row','Dim sh As Worksheet, n As Long\nFor Each sh In ThisWorkbook.Worksheets\n  n = n + 8\nNext sh\nDebug.Print n']
export function demo(l){
 if(l.id>=136&&l.id<=145)return 'Sub Mashq()\n'+vba[l.id-136]+'\nEnd Sub'
 if(l.id>=146&&l.id<=155){
 let values=sql[l.id-146].split(',').map((x,i)=>'('+(+x||i+1)+',"'+x+'",'+(l.id===152?[50,110,180][i]:+x||10)+','+(+x||0)+')').join(',').replaceAll('"',"'")
 return 'WITH savdo(id,hudud,summa,qarz) AS (VALUES '+values+'),\nmijoz(id) AS (VALUES (1),(2))\n'+l.formula+';'
 }
 return l.formula
}
export function steps(l){let a=lab(l);return [flow[l.m],l.tip,end[l.m],a.challenge]}
export function columns(a){return a.cols.map((name,i)=>{let k='ABCD'[i];return k+' · '+name+' → '+Object.keys(a.grid).filter(key=>key[0]===k&&key!==k+'1').map(key=>a.grid[key]===''?'∅':a.grid[key]).join(' / ')})}
export const ranges=a=>[...new Set(a.fx.match(/[A-D]\d+(?::[A-D]\d+)?/g))].map(k=>k+' → '+a.cols[k.charCodeAt(0)-65]+(k.includes(':')?' (oraliq)':' = '+a.grid[k]))
export const version=(m,v)=>m===8?(v==='2016'?'Excel 2016 Windows • Данные → Создать запрос':'Данные → Получить данные'):m===9?'Power Pivot menyusi yo‘q bo‘lsa, Файл → Параметры → Надстройки → COM ni tekshiring. Ayrim nashrlarda mavjud emas.':m===10?'Power BI Desktop, Windows':m===11?'Windows Excel • .xlsm':m===12?'SQLite • SQL':('Excel '+v+' • '+(['365','2021'].includes(v)?'Eski versiyalar bilan almashish uchun klassik formulalar berilgan.':'Dinamik massivlar talab qilinmaydi.'))
const how={
 SUMIFS:'Avval yig‘indi oralig‘i yoziladi. Keyingi har juftlik bitta mezon ustuni va mos shartdan iborat. Barcha shartlar bitta satrda rost bo‘lishi kerak.',
 SUMIF:'Birinchi oraliqdagi yozuvlar shartga mosligi bilan tanlanadi. Uchinchi argumentdagi tegishli qiymatlar yig‘iladi.',
 COUNTIFS:'Har ikki argument bitta mezon hosil qiladi. Natija barcha mezonlardan o‘tgan satrlar soni.',
 COUNTIF:'Birinchi argumentda tekshiriladigan qiymatlar, ikkinchisida mezon turadi. > va < qat’iy chegaralardir.',
 SUMPRODUCT:'Birinchi satrga birinchi satr, keyingisiga keyingisi mos keladi. Har juft ko‘paytma oxirida jamlanadi. Noyob sonni sanashda har takrorga 1/takror soni ulushi beriladi.',
 VLOOKUP:'Tartib quyidagicha — kalit, qidiruv jadvali, qaytariladigan ustun raqami, moslik turi. Jadvalning chap ustuni 1 deb sanaladi.',
 HLOOKUP:'Birinchi qatordagi kalitni toping. Berilgan satr raqamini oraliq boshidan sanab shu ustundagi qiymatni oling.',
 INDEX:'Natija keladigan oraliq birinchi turadi. Satr raqami va kerak bo‘lsa ustun raqami shu oraliq ichidan sanaladi.',
 MATCH:'Kalit, bitta satr yoki ustun, moslik turi. 0 aniq tenglikni tekshiradi.',
 IFERROR:'Birinchi ifodani alohida hisoblab ko‘ring. Xato chiqqandagina ikkinchi qiymat qaytariladi.',
 IF:'Birinchi qism mantiqiy tekshiruv. Rost bo‘lsa ikkinchi, yolg‘on bo‘lsa uchinchi qism olinadi.',
 SUM:'Faqat berilgan oraliqdagi sonlarni qo‘shing. Oldindan jamlangan qator yana tanlanmaganini tekshiring.',
 DATE:'Avval yil, so‘ng oy va kun. Sanani matnga aylantirmang, aks holda farqni olish qiyinlashadi.',
 NETWORKDAYS:'Boshlanish va yakun sanasini kiriting. Ixtiyoriy uchinchi argument bayram sanalari ro‘yxatini oladi.',
 MID:'Matn, birinchi olinadigan belgi tartibi va olinadigan belgilar soni ketma-ket yoziladi.',
 ROUND:'Birinchi ifoda to‘liq hisoblanadi. Ikkinchi argument nechta kasr xonasi qoldirilishini bildiradi.',
 LARGE:'Oraliqdan keyingi argument eng kattadan boshlab nechanchi qiymat olinishi kerakligini belgilaydi.',
 DIVIDE:'Birinchi ifoda surat, ikkinchisi maxraj. Uchinchi argument nolga bo‘linish holatidagi doimiy qiymat.',
 CALCULATE:'Birinchi ifoda qayta hisoblanadi. Keyingi argumentlar uning filtr kontekstini o‘zgartiradi.'
}
export function breakdown(l,a){
 let fns=[...new Set(a.fx.match(/[A-Z.]+(?=\()/g)||[])].filter(n=>how[n])
 let main=l.formula.match(/^[A-Z]+(?=\()/)?.[0]
 if(how[main])fns.unshift(main)
 return fns.length?fns.slice(0,3).map(n=>n+' · '+how[n]):[a.cols.map((c,i)=>'ABCD'[i]+' ustuni — '+c.toLowerCase()).join('. ')+'. '+(a.fx.includes('/')?'Maxrajni avval tekshiring. Qavs ichidagi amallarni bo‘lishdan oldin bajaring.':a.fx.includes('*')?'Miqdor va birlik qiymatini birinchi ko‘paytiring. Pul birligi har ikki tomonda mos bo‘lsin.':'Avval bitta satrni qo‘lda hisoblab ko‘ring. So‘ng hisobni qolgan satrlarga qo‘llang.')]
}
