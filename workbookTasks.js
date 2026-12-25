import { calc, lab } from './engine.js'
import { practiceTask } from './practice.js'
import { extraWork, builtIn } from './extensions.js'
import { isBasic } from './excelBasics.js'

const accounts = ['Hisob raqami', 'Kirim', 'Oy']
const docs = ['Hujjat №', 'Firma']
const price = ['Kod', 'Narx']
const buys = ['Dona', 'Narx']
const debt = ['Qarz', 'Kechikish (kun)']
const ledger = ['Hujjat', 'Yozuv']
const reverse = ['Narx', 'Kod']

function task(title, cols, rows, fx, q, hint, lock) {
  const grid = {}
  ;[cols, ...rows].forEach((row, i) => row.forEach((v, j) => {
    if (v != null) grid['ABC'[j] + (i + 1)] = v
  }))
  return { title, grid, fx, q, hint, lock, n: calc(fx, grid) }
}

// The first exercise in each file is the one demonstrated on the site.
// The four following exercises each change the task as well as the data.
const more = {
  1: [
    task('Yetkazib berish', ['Narx','Dona','Yetkazish'], [[85,6,40]], 'A2*B2+C2',
      'Oltita mahsulot sotib oldingiz. Yetkazish haqi bir marta olinadi. Jami qancha to‘laysiz?',
      'Uchala katakdan foydalaning. Avval xarid qiymatini hisoblang.'),
    task('Bitta kurs', ['Dollar','Kurs'], [[14,12650],[31],[25]], 'SUM(A2:A4)*$B$2',
      'Uchta to‘lovning jami qiymatini so‘mda toping. B2 katagini to‘liq mahkamlang.',
      'Dollarlarni jamlang va kursga ko‘paytiring. Kursning ustuni ham, qatori ham o‘zgarmasin.', '$B$2'),
    task('O‘zgarmas ustun', ['Dona','Narx'], [[12,65]], '$A2*B2',
      'Xarid qiymatini hisoblang. Formulani o‘ngga ko‘chirganda dona soni A ustunida qolsin. Faqat A ustunini mahkamlang.',
      'Dollar belgisini ustun harfi oldiga qo‘ying. Qator raqami erkin qolsin.', '$A2'),
    task('O‘zgarmas qator', ['Summa','Ustama (%)'], [[900,12]], 'A2*B$2/100',
      'Faqat ustama miqdorini hisoblang. B2 dagi foizga havolada faqat 2-qatorni mahkamlang.',
      'Summani foizga ko‘paytirib, 100 ga bo‘ling. Dollar belgisi qator raqami oldida turadi.', 'B$2'),
  ],
  2: [
    task('Bitta hisob', accounts, [[5010,215,1],[5110,120,2],[5010,95,3],[5010,170,4]], 'SUMIF(A2:A5,5010,B2:B5)',
      'Barcha oylar bo‘yicha 5010 hisobiga qancha pul tushgan?', 'A ustunini tekshiring. Mos qatorlardagi B qiymatlarini jamlang.'),
    task('Chorak tushumi', accounts, [[5110,80,2],[5110,160,4],[5010,45,1],[5110,105,3],[5110,70,1]], 'SUMIFS(B2:B6,A2:A6,5110,C2:C6,"<=3")',
      'Birinchi chorakda 5110 hisobiga tushgan pulni jamlang.', '1-, 2- va 3-oylar birinchi chorakka kiradi.'),
    task('Yirik kirimlar', accounts, [[5010,150,6],[5110,250,6],[5010,240,5],[5010,90,6],[5010,310,6]], 'SUMIFS(B2:B6,A2:A6,5010,B2:B6,">=150",C2:C6,6)',
      'Iyun oyida 5010 hisobiga tushgan 150 va undan katta kirimlarni jamlang.', 'Iyun 6-oy. Hisob, miqdor va oy shartlari bir qatorda bajarilsin.'),
    task('Hisob qoldig‘i', ['Hisob raqami','Kirim','Chiqim'], [[5110,300,35],[5010,450,80],[5110,170,100],[5110,20,60]], 'SUMIF(A2:A5,5110,B2:B5)-SUMIF(A2:A5,5110,C2:C5)',
      '5110 hisobidagi jami kirimdan shu hisobning jami chiqimini ayiring.', 'Ikkita yig‘indi uchun ham bir xil hisob raqamini ishlating.'),
  ],
  3: [
    task('Raqamni sanash', ['Hujjat №'], [[72],[27],[72],[70],[72],[72]], 'COUNTIF(A2:A7,72)',
      '72-raqamli hujjat ro‘yxatda necha marta bor?', 'Faqat A ustunidagi aynan 72 ga teng sonlarni sanang.'),
    task('Ortiqcha nusxalar', docs, [[19,'Bog‘'],[19,'Nur'],[19,'Nur'],[18,'Nur'],[19,'Nur']], 'COUNTIFS(A2:A6,19,B2:B6,"Nur")-1',
      '«Nur» firmasining 19-raqamli hujjatidan bitta nusxa qoldiring. Nechta ortiqcha nusxa bor?', 'Firma nomi va raqamni tekshiring. Birinchi nusxani ayiring.'),
    task('Sana ham mos kelsin', ['Hujjat №','Firma','Oy kuni'], [[42,'Oqtepa',5],[42,'Oqtepa',6],[42,'Orzu',5],[42,'Oqtepa',5],[43,'Oqtepa',5]], 'COUNTIFS(A2:A6,42,B2:B6,"Oqtepa",C2:C6,5)',
      'Oyning 5-kunida «Oqtepa» firmasining 42-raqamli hujjati necha marta kiritilgan?', 'Raqam, firma va kun bo‘yicha uchta shart qo‘ying.'),
    task('Takror belgisi', docs, [[32,'Zar'],[33,'Zar'],[32,'Oq'],[33,'Oq'],[32,'Zar']], 'IF(COUNTIFS(A2:A6,A2,B2:B6,B2)>1,1,0)',
      'A2 va B2 dagi hujjat shu firmada yana uchrasa 1, aks holda 0 chiqaring.', 'Birinchi yozuvning o‘zi ham sanaladi. Takror bo‘lsa, soni bittadan ko‘p bo‘ladi.'),
  ],
  4: [
    task('Sotuv narxi', ['Kod','Tannarx','Narx'], [[45,100,140],[48,90,130],[41,75,110],[49,95,125]], 'VLOOKUP(41,A2:C5,3,0)',
      '41 kodli mahsulotning sotuv narxini kod bo‘yicha toping.', 'Qidiruvni A ustunidan boshlang. Sotuv narxi uchinchi ustunda.'),
    task('Buyurtma narxi', price, [[116,45],[112,55],[115,65],[114,75]], 'VLOOKUP(112,A2:B5,2,0)*7',
      '112 kodli mahsulotdan 7 dona olsangiz, jami qancha to‘laysiz?', 'Bir dona narxini aniq kod bo‘yicha topib, 7 ga ko‘paytiring.'),
    task('Narxlar farqi', price, [[52,290],[54,235],[51,165],[53,315]], 'VLOOKUP(53,A2:B5,2,0)-VLOOKUP(51,A2:B5,2,0)',
      '53 kodli mahsulot 51 kodli mahsulotdan qancha qimmat?', 'Ikkala narxni ham kod orqali toping. 53 kodli mahsulot narxidan boshlang.'),
    task('Chegirmali narx', price, [[91,360],[93,540],[92,420],[94,720]], 'VLOOKUP(92,A2:B5,2,0)*90%',
      '92 kodli mahsulotga 10% chegirma berildi. Yangi narxni toping.', 'Kodni aniq moslik bilan qidiring. Dastlabki narxning 90 foizi qoladi.'),
  ],
  5: [
    task('Qaytarilgan tovar', buys, [[10,65],[4,125],[-3,65],[2,70]], 'SUMPRODUCT(A2:A5,B2:B5)',
      'Manfiy miqdor qaytarilgan tovarni bildiradi. Xaridning sof qiymati qancha?', 'Har bir qatorni o‘z narxiga ko‘paytiring. Minus ishorasini saqlang.'),
    task('Yetkazish bilan', ['Dona','Narx','Yetkazish'], [[5,80,55],[3,145],[6,30]], 'SUMPRODUCT(A2:A4,B2:B4)+C2',
      'Barcha xaridlarni jamlang. C2 dagi yetkazish haqini faqat bir marta qo‘shing.', 'Avval mahsulotlarga sarflangan summani toping.'),
    task('Bir dona uchun', buys, [[2,60],[4,100],[4,130]], 'SUMPRODUCT(A2:A4,B2:B4)/SUM(A2:A4)',
      'Xaridning bir donasi o‘rtacha qanchaga tushdi?', 'Jami to‘lovni jami dona soniga bo‘ling.'),
    task('Sotishdan foyda', ['Dona','Tannarx','Sotuv narxi'], [[6,110,145],[3,100,125],[5,85,105]], 'SUMPRODUCT(A2:A4,C2:C4)-SUMPRODUCT(A2:A4,B2:B4)',
      'Barcha tovar sotildi. Jami tushumdan jami tannarxni ayirib, foydani hisoblang.', 'Dona sonidan ikkala hisobda ham foydalaning.'),
  ],
  6: [
    task('Kodning o‘rni', ['Kod'], [[208],[204],[206],[201],[207]], 'MATCH(201,A2:A6,0)',
      '201 kodi A2:A6 ro‘yxatida nechanchi o‘rinda turibdi?', 'A2 birinchi o‘rin hisoblanadi. Aniq moslikni tanlang.'),
    task('Narxdan kodga', reverse, [[260,801],[195,803],[225,806],[235,802]], 'INDEX(B2:B5,MATCH(195,A2:A5,0))',
      'Narxi 195 bo‘lgan mahsulotning kodini toping.', 'Narxni A ustunidan qidiring. Natijani B ustunidan oling.'),
    task('Ombor qoldig‘i', ['Qoldiq','Narx','Kod'], [[45,70,62],[82,60,65],[36,65,63],[55,75,64]], 'INDEX(A2:A5,MATCH(63,C2:C5,0))',
      '63 kodli mahsulotdan omborda necha dona qoldi?', 'Kodni C ustunidan toping. Shu o‘rindagi qoldiq A ustunida.'),
    task('Zaxira qiymati', ['Dona','Narx','Kod'], [[9,60,71],[7,55,72],[5,85,74],[8,75,73]], 'INDEX(A2:A5,MATCH(73,C2:C5,0))*INDEX(B2:B5,MATCH(73,C2:C5,0))',
      '73 kodli mahsulotning ombordagi jami qiymatini toping.', 'Kodni qidirib, unga mos miqdor va narxni alohida oling. Ularni ko‘paytiring.'),
  ],
  7: [
    task('To‘g‘ri bo‘linma', ['Jami','Dona'], [[960,12]], 'IFERROR(A2/B2,-1)',
      'Bir dona narxini hisoblang. Dona soni nol bo‘lib qolsa, formula −1 qaytarsin.', 'IFERROR bilan bo‘lish amalini himoyalang.'),
    task('Reja bajarilishi', ['Bajarildi','Reja'], [[240,0]], 'IFERROR(A2/B2*100,0)',
      'Bajarilgan ishni rejaga bo‘lib, 100 ga ko‘paytiring. Bo‘lish imkonsiz bo‘lsa, 0 chiqaring.', 'Foiz hisobini to‘liq IFERROR ichiga oling. Natijani oddiy son sifatida qoldiring.'),
    task('Ro‘yxatda yo‘q kod', price, [[31,260],[33,310],[34,285],[35,255]], 'IFERROR(VLOOKUP(32,A2:B5,2,0),-9)',
      '32 kodli mahsulot narxini toping. Kod ro‘yxatda yo‘q bo‘lsa, −9 chiqaring.', 'VLOOKUP uchun aniq moslikni tanlang. Qidiruvni IFERROR bilan o‘rang.'),
    task('Ikki guruh xarajati', ['Xarajat','Buyurtma'], [[420,7],[360,0]], 'IFERROR(A2/B2,0)+IFERROR(A3/B3,0)',
      'Har bir guruhda bitta buyurtmaga to‘g‘ri kelgan xarajatni topib, ikkalasini qo‘shing. Xato chiqqan guruh uchun 0 oling.', 'Har bir bo‘linma uchun alohida IFERROR ishlating.'),
  ],
  8: [
    task('Muddat chegarasi', debt, [[510,7]], 'IF(AND(A2>0,B2>7),A2,0)',
      'Qarz musbat va kechikish 7 kundan ko‘p bo‘lsa, qarzni ko‘rsating. Aks holda 0 chiqaring.', '7 kunning o‘zi chegaradan oshmaydi. Ikkala shartni AND bilan bog‘lang.'),
    task('Mijozlarni sanash', debt, [[120,5],[0,9],[350,0],[220,8],[80,2]], 'COUNTIFS(A2:A6,">0",B2:B6,">0")',
      'Nechta mijozning to‘lanmagan qarzi bor va muddati o‘tgan?', 'Qarz va kun bir vaqtda noldan katta bo‘lsin.'),
    task('Bir oylik kechikish', debt, [[180,30],[210,31],[85,29],[270,45],[0,40]], 'SUMIFS(A2:A6,A2:A6,">0",B2:B6,">=30")',
      'Kamida 30 kun kechikkan musbat qarzlarni jamlang.', '30 kun ham hisobga kiradi. Mos mijozlarning qarzlarini qo‘shing.'),
    task('Kechikish to‘lovi', debt, [[850,16]], 'IF(AND(A2>0,B2>14),A2*2%,0)',
      'Mashq shartiga ko‘ra, qarz musbat va kechikish 14 kundan oshsa, qarzning 2 foizini hisoblang. Aks holda 0 chiqaring.', 'Shart bajarilganda faqat qo‘shimcha to‘lov miqdorini qaytaring.'),
  ],
  9: [
    task('Ikki kasr xonasi', ['Jami','Dona'], [[1250,7]], 'ROUND(A2/B2,2)',
      'Bir dona narxini hisoblab, verguldan keyin ikki xona qoldiring.', 'ROUND funksiyasining ikkinchi argumenti kasr xonalari sonidir.'),
    task('Yuzlikka yaxlitlash', ['Xarajat'], [[13865]], 'ROUND(A2,-2)',
      'Xarajatni eng yaqin yuzlikka yaxlitlang.', 'ROUND da yuzlik uchun manfiy xona sonini tanlang.'),
    task('Taqsimot qoldig‘i', ['Summa','Bo‘limlar'], [[1001,5]], 'A2-ROUND(A2/B2,0)*B2',
      'Har bir bo‘lim ulushini butun songa yaxlitlang. Jami puldan taqsimlangan summani ayiring.', 'Yaxlitlangan ulushni bo‘limlar soniga ko‘paytiring.'),
    task('Avval jamlash', ['Xarajat'], [[14.4],[17.4],[23.4]], 'ROUND(SUM(A2:A4),0)',
      'Uchta xarajatni qo‘shing va faqat yakuniy summani butun songa yaxlitlang.', 'SUM natijasini ROUND ichida ishlating.'),
  ],
  10: [
    task('Ortiqcha yozuv', ledger, [[1520,620],[null,590],[null,360]], 'A2-SUM(B2:B4)',
      'Hujjatdan yozuvlar jamini ayiring. Yozuvlar ortiqcha bo‘lsa, manfiy ishorani saqlang.', 'Avval B ustunini jamlang. Ayirishni A2 dan boshlang.'),
    task('Yetishmagan to‘lov', ledger, [[3200,790],[null,1130],[null,405],[null,240]], 'A2-SUM(B2:B5)',
      'To‘rtta to‘lov kiritildi. Hujjat to‘liq yopilishi uchun yana qancha to‘lash kerak?', 'B5 dagi oxirgi to‘lovni ham hisobga oling.'),
    task('Ikki reyestr', ['Bank','Kassa'], [[460,540],[320,235],[280,310]], 'ABS(SUM(A2:A4)-SUM(B2:B4))',
      'Bank va kassa yozuvlari jamlari o‘rtasidagi farqni musbat son sifatida chiqaring.', 'Ustunlarni alohida jamlang. Farqning modulini ABS bilan oling.'),
    task('Moslik belgisi', ledger, [[2850,680],[null,1270],[null,900]], 'IF(A2=SUM(B2:B4),1,0)',
      'Hujjat summasi yozuvlar jamiga teng bo‘lsa 1, aks holda 0 qaytaring.', 'IF ichida A2 ni B2:B4 yig‘indisi bilan taqqoslang.'),
  ],
}

// These cases test conditions that a single numeric perturbation cannot cover.
const probes = {
  3: { 5: [{ B6: 'Oq' }] },
  4: { 2: [{ A4: 48, A3: 41 }], 3: [{ A2: 112, A3: 116 }], 4: [{ A4: 52, A2: 51 }], 5: [{ A2: 92, A4: 91 }] },
  6: { 1: [{ B2: 37, B3: 34 }], 2: [{ A2: 201, A5: 208 }], 3: [{ A2: 195, A3: 260 }], 4: [{ C4: 62, C2: 63 }], 5: [{ C5: 71, C2: 73 }] },
  7: { 2: [{ B2: 0 }], 4: [{ A2: 32 }], 5: [{ B2: 0, B3: 4 }] },
  8: { 1: [{ B2: -1 }], 2: [{ A2: 0, B2: 8 }], 5: [{ B2: 14 }] },
  9: { 3: [{ A2: 13849 }] },
  10: { 4: [{ A2: 800 }] },
}
export function workbookTasks(l) {
  if (!isBasic(l.id)) return builtIn(l.id) ? extraWork(l) : []
  const a = lab(l)
  const first = l.id === 1
    ? { payments: true, title: 'Oltita to‘lov', q: 'Oltita to‘lovni so‘mga aylantiring. Kursni 12 700 ga o‘zgartiring va pastdagi jadvalni to‘ldiring.' }
    : { ...a, ...practiceTask(l, a), title: l.title }
  return [first, ...more[l.id]].map((a,i) => ({ ...a, probe: probes[l.id]?.[i+1] }))
}
