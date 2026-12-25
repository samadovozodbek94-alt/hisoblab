import { builtIn, extendedQuestions } from './extensions.js'
import { lessons } from './lessons.js'
import { practiceQuestion } from './quiz.js'
import { calc } from './engine.js'

export const isBasic = id => Number.isInteger(id) && id >= 1 && id <= 10

// Numeric keys are evaluated from the displayed table, with headers in row 1.
function table(q, cols, rows, fx, wrong, hint, solution) {
  const grid = {}
  rows.forEach((row, i) => row.forEach((v, j) => { grid['ABCD'[j] + (i + 2)] = v }))
  return { q, cols, rows, formula: '=' + fx, n: calc(fx, grid), wrong, hint, solution }
}
function choice(q, n, wrong, hint, solution) {
  return { q, n, wrong, hint, solution }
}
const money = ['Dollar', 'Kurs (so‘m)']
const accounts = ['Hisob raqami', 'Kirim', 'Oy']
const docs = ['Hujjat', 'Firma']
const price = ['Kod', 'Narx']
const purchase = ['Dona', 'Narx']
const reverse = ['Narx', 'Kod']
const divide = ['Jami', 'Dona']
const debt = ['Qarz', 'Kechikish (kun)']
const share = ['Summa', 'Bo‘limlar soni']
const ledger = ['Hujjat', '1-yozuv', '2-yozuv']
const exact = 'Kodni toping va shu qatordagi narxni oling.'
const pairs = 'Har bir narxni o‘z qatoridagi dona soniga ko‘paytiring.'
const both = 'Ikkala shart bir qatorda bajarilishi kerak.'
const balance = 'Avval yozuvlarni jamlang. Hujjat summasidan shu jamini ayiring.'

// Each lesson retains its original applied question plus four new skills checks.
const course = {
  1: [
    choice('C5 dagi =B5*$B$2 formulasi C6 ga ko‘chirildi. Qaysi formula hosil bo‘ladi?', '=B6*$B$2', ['=B5*$B$2','=B6*$B$3','=C5*$B$2'], 'Faqat mahkamlanmagan qator raqami siljiydi.', 'B5 bir qator pastga siljib B6 bo‘ladi. $B$2 joyida qoladi.'),
    choice('Formulani istalgan tomonga ko‘chirganda kurs doim D3 dan olinishi uchun qaysi havola kerak?', '$D$3', ['D3','D$3','$D3'], 'Ustun ham, qator ham o‘zgarmasin.', 'Birinchi $ D ustunini, ikkinchisi 3-qatorni mahkamlaydi.'),
    choice('=$A4*B$2 formulasini bir ustun o‘ngga ko‘chirdingiz. Endi u qanday yoziladi?', '=$A4*C$2', ['=$B4*C$2','=$A5*B$2','=$A4*B$2'], 'O‘ngga ko‘chirganda faqat erkin ustun almashadi.', '$A ustuni mahkamlangan. B ustuni C ga siljiydi, 2-qator o‘zgarmaydi.'),
    table('Kurs 12 500 dan 12 800 ga oshdi. Shu dollarni almashtirsangiz, avvalgidan qancha ko‘p so‘m olasiz?', ['Dollar','Eski kurs','Yangi kurs'], [[20,12500,12800]], 'A2*(C2-B2)', [300,250000,256000], 'Avval bir dollardagi farqni toping.', 'Har dollardan 300 so‘m ko‘proq olasiz. 20 × 300 = 6 000 so‘m.'),
  ],
  2: [
    table('Mart oyida 5010 hisobiga jami qancha kirim bo‘lgan?', accounts, [[5010,80,3],[5110,55,3],[5010,60,2],[5010,35,3]], 'SUMIFS(B2:B5,A2:A5,5010,C2:C5,3)', [80,170,175], both, 'Mart 3-oy. 5010 hisobiga martda 80 va 35 tushgan. Jami 115.'),
    choice('A ustunida hisob raqami, B da kirim, C da oy bor. SUMIFS bilan pulni jamlashda birinchi qaysi oraliq yoziladi?', 'B2:B8', ['A2:A8','C2:C8','A2:C8'], 'Birinchi oraliqda qo‘shiladigan sonlar turadi.', 'Kirimlar B ustunida. Hisob raqami va oy keyin shart sifatida yoziladi.'),
    table('Oyidan qat’i nazar, 5110 hisobiga qancha pul kelgan?', accounts, [[5110,145,1],[5010,45,1],[5110,70,2],[5110,25,3]], 'SUMIF(A2:A5,5110,B2:B5)', [215,190,285], 'Bu safar bitta shart yetarli.', '5110 hisobining uchta kirimi bor. 145 + 70 + 25 = 240.'),
    table('4-oyda 5110 hisobiga kirim 200 deb yozilgan. Jadvaldagi to‘g‘ri jamidan bu son qancha ko‘p?', accounts, [[5110,90,4],[5110,70,4],[5010,40,4]], '200-SUMIFS(B2:B4,A2:A4,5110,C2:C4,4)', [0,70,160], 'Boshqa hisobga tushgan pulni ajrating.', 'To‘g‘ri jami 90 + 70 = 160. Ortiqcha qo‘shilgan 40 boshqa hisobga tegishli.'),
  ],
  3: [
    table('Har bir hujjatning birinchi nusxasi qoladi. Nechta ortiqcha 31-raqamli hujjatni olib tashlash kerak?', ['Hujjat'], [[31],[42],[31],[31],[31]], 'COUNTIF(A2:A6,31)-1', [2,4,5], 'Asl nusxani ortiqcha deb sanamang.', '31 jami 4 marta yozilgan. Bitta nusxa qoladi, 4 − 1 = 3 tasi ortiqcha.'),
    choice('Ikki firma bir xil hujjat raqamini ishlatadi. Takrorni faqat bitta firma ichida topish uchun nimalar mos kelishi kerak?', 'Firma ham, raqam ham', ['Faqat raqam','Faqat firma','Faqat summa'], 'Hujjat kimga tegishli ekanini ham hisobga oling.', 'Bir xil raqam turli firmalarda alohida hujjat bo‘lishi mumkin. Ikkala belgini birga tekshiring.'),
    table('«Zamin» firmasida 8-raqamli hujjat nechta?', docs, [[8,'Navro‘z'],[9,'Zamin'],[8,'Zamin'],[8,'Zamin'],[8,'Atlas']], 'COUNTIFS(A2:A6,8,B2:B6,"Zamin")', [1,3,4], both, '«Zamin»da uchta hujjat bor. Ulardan ikkitasi 8, bittasi 9 raqamli.'),
    choice('=COUNTIF($A$2:$A$9,A2) formulasini bir qator pastga ko‘chirsangiz, qaysi qismi o‘zgaradi?', 'A2 mezoni A3 bo‘ladi', ['Oraliq A3:A10 bo‘ladi','A2 mezoni B2 bo‘ladi','Hech biri o‘zgarmaydi'], 'Dollar belgisi bor va yo‘q qismlarni solishtiring.', 'Qidiruv oralig‘i mahkamlangan. Tekshirilayotgan hujjatning katagi A3 ga siljiydi.'),
  ],
  4: [
    table('Kodlar tartib bilan yozilmagan. 72 kodiga mos narxni toping.', price, [[74,260],[72,290],[71,215],[73,245]], 'VLOOKUP(72,A2:B5,2,0)', [215,245,260], exact, '72 ikkinchi ma’lumot qatorida. Yonidagi narx 290.'),
    choice('VLOOKUP faqat aynan mos kodni olishi uchun oxirgi argumentga qaysi son yoziladi?', 0, [1,2,-1], 'Taxminiy qidiruvni o‘chiradigan qiymat kerak.', '0 aniq moslikni bildiradi. 1 taxminiy qidiruv uchun ishlatiladi.'),
    table('Mahsulot kodi 15. VLOOKUP narxni uchinchi ustundan olsa, natija qancha?', ['Kod','Tannarx','Narx'], [[12,125,160],[15,160,195],[17,190,220]], 'VLOOKUP(15,A2:C4,3,0)', [160,190,220], 'Ustunlarni koddan boshlab sanang.', '15 kodi qatorida tannarx 160, sotuv narxi 195. Uchinchi ustun 195 ni beradi.'),
    choice('=VLOOKUP(44,B2:D8,2,0) kodni B ustunida topdi. Natijani qaysi ustundan oladi?', 'C', ['A','B','D'], 'Tanlangan oraliq B ustunidan boshlanadi.', 'B birinchi, C ikkinchi, D uchinchi ustun. 2 soni C ustunini tanlaydi.'),
  ],
  5: [
    table('Daftar va ruchkalar uchun jami qancha to‘lanadi?', purchase, [[5,90],[3,60]], 'SUMPRODUCT(A2:A3,B2:B3)', [570,450,720], pairs, '5 × 90 = 450 va 3 × 60 = 180. Jami 630.'),
    choice('A2:A6 da dona soni, B2:B6 da bir dona narxi bor. Qaysi formula jami xaridni hisoblaydi?', '=SUMPRODUCT(A2:A6,B2:B6)', ['=SUM(A2:A6,B2:B6)','=SUM(A2:A6)*SUM(B2:B6)','=SUMPRODUCT(A2:A6,A2:A6)'], pairs, 'SUMPRODUCT bir qatordagi sonlarni ko‘paytirib, natijalarni qo‘shadi.'),
    table('Ikkinchi mahsulotning narxi 10 ga oshdi. Umumiy xarajat qanchaga ko‘payadi?', purchase, [[6,70],[4,110],[2,90]], 'A3*10', [10,60,120], 'Faqat ikkinchi mahsulot soni kerak.', 'Narx har bir dona uchun 10 ga oshdi. 4 × 10 = 40.'),
    table('Omborga qaytarilgan mahsulot minus bilan yozilgan. Qaytarishdan keyin xarid qiymati qancha?', purchase, [[8,50],[3,80],[-2,50]], 'SUMPRODUCT(A2:A4,B2:B4)', [640,740,400], 'Oxirgi qatorni manfiy qiymat bilan hisoblang.', '400 + 240 − 100 = 540. Qaytarilgan ikki dona uchun 100 ayiriladi.'),
  ],
  6: [
    table('Kodlar o‘ngda berilgan. 82 kodining chapidagi narx qancha?', reverse, [[120,81],[140,83],[165,82],[190,84]], 'INDEX(A2:A5,MATCH(82,B2:B5,0))', [120,140,190], 'Avval o‘ngdan kodni, keyin chapdan narxni toping.', '82 uchinchi o‘rinda. Chapdagi uchinchi narx 165.'),
    table('MATCH bilan 52 kodini qidirsangiz, ro‘yxat ichida nechanchi o‘rin chiqadi?', ['Kod'], [[48],[53],[50],[52],[54]], 'MATCH(52,A2:A6,0)', [3,5,52], 'Sarlavhani sanamang.', '52 dan oldin uchta kod bor. Ro‘yxatdagi o‘rni 4, Excel qatori esa 5.'),
    choice('Kodlar B2:B9 da, narxlar A2:A9 da. MATCH topgan o‘ringa mos narxni olish uchun INDEX ga qaysi oraliqni berasiz?', 'A2:A9', ['B2:B9','A1:A8','B1:B8'], 'INDEX javob olinadigan ustun bilan ishlaydi.', 'Narxlar A ustunida. Ikki oraliq ham bir xil qatordan boshlanishi kerak.'),
    table('Narxi 240 bo‘lgan mahsulotning kodini toping.', reverse, [[220,31],[250,32],[240,34],[260,35]], 'INDEX(B2:B5,MATCH(240,A2:A5,0))', [31,32,35], 'Bu safar chapdan qidirib, o‘ngdan javob oling.', '240 uchinchi qatorda. Shu qatorning kodi 34.'),
  ],
  7: [
    table('Jami pulni dona soniga bo‘ling. Xato chiqsa, −9 yoziladi. Natija qancha?', divide, [[540,9]], 'IFERROR(A2/B2,-9)', [-9,0,540], 'Avval bo‘lish mumkinligini tekshiring.', '540 ÷ 9 = 60. Hisoblashda xato yo‘q, shuning uchun −9 ishlatilmaydi.'),
    choice('Bo‘lishda xato chiqsa, «Tekshiring» yozuvini chiqarish uchun qaysi funksiya mos?', 'IFERROR', ['COUNTIF','ROUND','SUMIF'], 'Funksiya avval hisoblaydi, xatoda boshqa qiymat beradi.', 'IFERROR hisoblash muvaffaqiyatsiz bo‘lganda ikkinchi argumentni ko‘rsatadi.'),
    table('Kod 19 jadvalda topilmasa, formula −7 qaytaradi. Ekranda nima chiqadi?', price, [[17,85],[18,90],[20,100]], 'IFERROR(VLOOKUP(19,A2:B4,2,0),-7)', [90,100,0], 'Yaqin kodni olish mumkin emas.', '19 jadvalda yo‘q. Aniq qidiruvdagi xatoni IFERROR −7 bilan almashtiradi.'),
    table('=IFERROR(A2/B2,99) formulasi berilgan. Jami pul 0, dona soni 6. Natija qanday?', divide, [[0,6]], 'IFERROR(A2/B2,99)', [6,99,-1], '0 ni songa bo‘lish bilan sonni 0 ga bo‘lishni farqlang.', '0 ÷ 6 = 0. Bu to‘g‘ri hisob, shu sababli 99 chiqmaydi.'),
  ],
  8: [
    table('Qarz bor, ammo to‘lov sanasi bugun. Faqat kechikkan qarzni ko‘rsatsak, qancha chiqadi?', debt, [[720,0]], 'IF(AND(A2>0,B2>0),A2,0)', [720,1,-1], 'Kechikish ham 0 dan katta bo‘lishi kerak.', 'Kechikish 0 kun. Hali muddati o‘tgan qarz yo‘q.'),
    choice('Qarz ham, kechikkan kunlar ham 0 dan katta bo‘lishi shart. Qaysi shart mos?', 'AND(A2>0,B2>0)', ['OR(A2>0,B2>0)','AND(A2>0,B2>=0)','OR(A2=0,B2=0)'], 'Ikkala shart ham bajarilishi kerak.', 'AND ikkala shartni talab qiladi. >0 yozilganda nol hisobga kirmaydi.'),
    table('Qarz musbat va kechikish 10 kundan ko‘p bo‘lsa, summani oling. Qolgan holatlarda 0. Natija qancha?', debt, [[390,10]], 'IF(AND(A2>0,B2>10),A2,0)', [390,10,39], '10 kun bilan 10 kundan ko‘pni ajrating.', '10 soni 10 dan katta emas. Shuning uchun natija 0.'),
    table('Nechta mijozning qarzi ham, kechikkan kunlari ham 0 dan katta?', debt, [[240,3],[0,6],[180,0],[95,5]], 'COUNTIFS(A2:A5,">0",B2:B5,">0")', [1,3,4], both, 'Birinchi va oxirgi mijoz ikkala shartga mos. Jami 2 ta.'),
  ],
  9: [
    table('Pulni bo‘limlarga teng bo‘ling. Bir bo‘lim ulushini eng yaqin butun songa yaxlitlang.', share, [[725,2]], 'ROUND(A2/B2,0)', [362,362.5,365], 'Kasr qismi 0,5 bo‘lsa, musbat son yuqoriga yaxlitlanadi.', '725 ÷ 2 = 362,5. Butun songa yaxlitlasak, 363.'),
    choice('ROUND funksiyasida verguldan keyin ikki xona qoldirish uchun ikkinchi argument nechaga teng bo‘ladi?', 2, [-2,0,1], 'Musbat argument kasr xonalarini bildiradi.', '2 ikki kasr xonasini saqlaydi. −2 esa yuzliklargacha yaxlitlaydi.'),
    table('Narxni o‘nliklargacha yaxlitlang. Qaysi qiymat chiqadi?', ['Narx'], [[1846]], 'ROUND(A2,-1)', [1840,1846,1800], 'Birlik xonasiga qarang.', 'Oxirgi raqam 6. Eng yaqin o‘nlik 1 850.'),
    table('100 so‘mni 3 kishiga bo‘ldingiz. Har biriga yaxlitlab 33 so‘mdan bersangiz, necha so‘m qoladi?', ['Summa','Kishilar soni'], [[100,3]], 'A2-ROUND(A2/B2,0)*B2', [0,3,-1], 'Uch marta 33 ni jami puldan ayiring.', '3 × 33 = 99. 100 − 99 = 1 so‘m.'),
  ],
  10: [
    table('Hujjat summasidan ikkala yozuvni ayiring. Farq qancha?', ledger, [[980,470,540]], 'A2-B2-C2', [30,0,510], balance, 'Yozuvlar jami 1 010. 980 − 1 010 = −30.'),
    choice('Hujjat summasidan yozuvlar jamini ayirganda −45 chiqdi. Bu nimani bildiradi?', 'Yozuvlar jami 45 ga ko‘p', ['Hujjat summasi 45 ga ko‘p','Summalar teng','Bitta yozuv 45 ga teng'], 'Qaysi sondan qaysi son ayirilganini tekshiring.', 'Natija manfiy. Demak, ayirilgan jami hujjatdagidan 45 ga katta.'),
    table('Hujjatga tenglashish uchun yana qancha pulni yozuv sifatida kiritish kerak?', ledger, [[1500,620,760]], 'A2-SUM(B2:C2)', [140,740,1380], balance, '620 + 760 = 1 380. Yetishmagan summa 1 500 − 1 380 = 120.'),
    choice('Hujjat A2 da, yozuvlar B2:B6 da. Hujjatdan yozuvlar jamini qaysi formula ayiradi?', '=A2-SUM(B2:B6)', ['=SUM(B2:B6)-A2','=A2-SUM(B2:B5)','=A2+SUM(B2:B6)'], 'Har bir yozuvni kiriting va ayirish yo‘nalishini tekshiring.', 'A2 dan B2 dan B6 gacha bo‘lgan beshta yozuv yig‘indisi ayiriladi.'),
  ],
}

// Lessons 11–14 still review the original exercises from 7–10.
// Give the last four basics lessons their own openers to avoid repeating them.
const openers = {
  7: choice('=IFERROR(90/0,"Narx yo‘q") katakda nimani ko‘rsatadi?', 'Narx yo‘q', ['0','90','#DIV/0!'], 'Bo‘lishda xato chiqsa, ikkinchi qism ishlaydi.', '90 ni nolga bo‘lib bo‘lmaydi. IFERROR shu xato o‘rniga «Narx yo‘q» yozuvini chiqaradi.'),
  8: table('Qarzi 300 dan oshgan va kamida 2 kun kechikkan mijozlarning jami qarzini toping.', debt, [[300,3],[450,2],[380,1],[350,4]], 'SUMIFS(A2:A5,A2:A5,">300",B2:B5,">=2")', [450,1100,1180], both, '450 va 350 ikkala shartga mos. Jami 800. 300 chegaradan oshmagan, 380 esa bir kun kechikkan.'),
  9: table('Bir dona mahsulot narxini ikki kasr xonasigacha yaxlitlang.', divide, [[280,6]], 'ROUND(A2/B2,2)', [46.66,46.7,47], 'Uchinchi kasr xonasiga qarang.', '280 ÷ 6 = 46,666… Uchinchi raqam 6 bo‘lgani uchun 46,67 chiqadi.'),
  10: table('Tekshiruvda ikkinchi yozuv 50 ga kam yozilgani aniqlandi. Uni tuzatgach, hujjatdan qancha qoldiq qoladi?', ledger, [[1200,540,580]], 'A2-B2-(C2+50)', [80,130,-30], 'Ikkinchi yozuvni avval 50 ga oshiring.', 'Ikkinchi yozuv 630 bo‘ladi. 1 200 − 540 − 630 = 30.'),
}

// Each row of this bank contains two independent questions from one topic.
const moduleExam = {
  1: [
    table('Mehmonxona narxi dollarda berilgan. Bir kecha uchun qancha so‘m to‘laysiz?', money, [[45,12600]], 'A2*B2', [562500,576000,630000], 'Kurs bir dollar uchun berilgan.', '45 × 12 600 = 567 000 so‘m.'),
    choice('=C7*D$2 ni ikki qator pastga ko‘chirsangiz, qaysi formula chiqadi?', '=C9*D$2', ['=C9*D$4','=C7*D$4','=E7*F$2'], 'Qator raqamidan oldingi $ belgisini toping.', 'C7 ikki qator pastda C9 bo‘ladi. D$2 ning qatori mahkamlangan.'),
  ],
  2: [
    table('Aprelda 5010 hisobiga jami qancha pul tushgan?', accounts, [[5010,110,4],[5110,55,4],[5010,30,3],[5010,80,4]], 'SUMIFS(B2:B5,A2:A5,5010,C2:C5,4)', [110,220,245], both, 'Aprel 4-oy. 110 + 80 = 190.'),
    table('Faqat 5110 hisobidagi 100 dan katta kirimlarni jamlang.', ['Hisob raqami','Kirim'], [[5110,100],[5110,135],[5010,180],[5110,120]], 'SUMIFS(B2:B5,A2:A5,5110,B2:B5,">100")', [355,435,235], '100 ning o‘zini olmang.', '135 va 120 mos keladi. Jami 255.'),
  ],
  3: [
    table('«Ipak» firmasining 24-raqamli hujjati bir marta qolishi kerak. Nechta nusxani o‘chirasiz?', docs, [[24,'Ipak'],[24,'Nur'],[24,'Ipak'],[26,'Ipak'],[24,'Ipak']], 'COUNTIFS(A2:A6,24,B2:B6,"Ipak")-1', [1,3,4], 'Bir asl nusxani saqlang.', 'Uchta mos yozuvdan bittasi qoladi. 3 − 1 = 2.'),
    choice('Dastlab har bir hujjat raqami bir marta yozilgan. Bir raqam yana ikki marta qo‘shildi. COUNTIF shu raqam uchun nechani qaytaradi?', 3, [1,2,4], 'Birinchi yozuv ham sanaladi.', 'COUNTIF barcha mos yozuvlarni oladi. 1 + 2 = 3.'),
  ],
  4: [
    table('Omborchi 108 kodli mahsulotdan 3 dona oldi. Ularning jami narxi qancha?', price, [[105,40],[108,55],[109,65]], 'VLOOKUP(108,A2:B4,2,0)*3', [55,120,195], exact, '108 kodi uchun bir dona 55. Uch donasi 165.'),
    choice('A2:C7 jadvalida A da kod, B da nom, C da narx bor. 61 kodi bo‘yicha aynan mos narxni olish uchun qaysi formula kerak?', '=VLOOKUP(61,A2:C7,3,0)', ['=VLOOKUP(61,A2:C7,2,0)','=VLOOKUP(61,A2:C7,3,1)','=VLOOKUP(61,A2:C7,1,0)'], 'Narx uchinchi ustunda.', 'Uchinchi ustun uchun 3, aniq moslik uchun oxirida 0 yoziladi.'),
  ],
  5: [
    table('Ikki xil qog‘oz va bitta turdagi ruchka xarid qilindi. Jami qiymat qancha?', purchase, [[2,150],[4,80],[6,25]], 'SUMPRODUCT(A2:A4,B2:B4)', [620,720,920], pairs, '300 + 320 + 150 = 770.'),
    table('Hisobda ikkinchi mahsulot unutildi. Jami xarajat qancha kam ko‘rsatilgan?', purchase, [[4,35],[7,45],[5,50]], 'A3*B3', [245,250,350], 'Faqat tushib qolgan qatorni hisoblang.', 'Ikkinchi qator 7 × 45 = 315.'),
  ],
  6: [
    table('Kodlar o‘ng ustunda. 16 kodli mahsulotdan ikki dona qancha turadi?', reverse, [[48,15],[62,17],[54,16]], 'INDEX(A2:A4,MATCH(16,B2:B4,0))*2', [54,96,124], 'Mos narxni ikkiga ko‘paytiring.', '16 ning narxi 54. Ikki donasi 108.'),
    choice('MATCH qidiruvda 3 ni qaytardi. =INDEX(D5:D9,3) qaysi katakni oladi?', 'D7', ['D3','D6','D8'], 'D5 birinchi o‘rin.', 'D5, D6, D7 ketma-ketligida uchinchi katak D7.'),
  ],
  7: [
    table('Transport xarajatini buyurtmalarga bo‘ling. Buyurtma yo‘q bo‘lsa, −2 yozilsin. Natija qancha?', ['Xarajat','Buyurtmalar'], [[620,0]], 'IFERROR(A2/B2,-2)', [0,2,620], 'Nolga bo‘lish mumkinmi?', '620 ÷ 0 xato beradi. Zaxira qiymat −2.'),
    table('Kod topilmasa, 0 chiqadi. 42 kodiga qanday qiymat qaytadi?', price, [[41,75],[43,95],[42,85]], 'IFERROR(VLOOKUP(42,A2:B4,2,0),0)', [0,75,95], exact, '42 mavjud. Uning narxi 85, shuning uchun zaxira qiymat ishlatilmaydi.'),
  ],
  8: [
    table('Faqat qarzi bor va 7 kundan ko‘p kechikkan mijozlarning qarzini jamlang.', debt, [[150,7],[220,8],[90,15],[0,20]], 'SUMIFS(A2:A5,A2:A5,">0",B2:B5,">7")', [220,370,460], both, '8 va 15 kun kechikkan qarzlar mos. 220 + 90 = 310.'),
    choice('Qarz 0, kechikish 12 kun. AND(qarz>0,kun>0) nega bajarilmaydi?', 'Qarz nolga teng', ['12 musbat son','Ikkala son teng emas','Kechikish 10 kundan ko‘p'], 'Har bir shartni alohida tekshiring.', '0 soni 0 dan katta emas. AND uchun bitta yolg‘on shart kifoya.'),
  ],
  9: [
    table('Tushumni uch bo‘limga bo‘ling. Bir bo‘lim ulushini bir kasr xonasigacha yaxlitlang.', share, [[400,3]], 'ROUND(A2/B2,1)', [133,133.33,133.4], 'Ikkinchi kasr xonasiga qarang.', '400 ÷ 3 = 133,333… Bir kasr xonasida 133,3.'),
    choice('Katakda 74,6 turibdi. Ko‘rinishida kasr xonalari yashirildi. Formula qaysi qiymat bilan hisoblaydi?', 74.6, [74,75,70], 'Faqat ko‘rinish o‘zgardi.', 'Format sonning saqlangan qiymatini o‘zgartirmaydi. Hisobda 74,6 qoladi.'),
  ],
  10: [
    table('Hisobchi hujjat summasidan ikkala to‘lovni ayirdi. Qoldiq qancha?', ledger, [[2160,840,1290]], 'A2-SUM(B2:C2)', [-30,0,870], balance, '2 160 − 2 130 = 30.'),
    table('Reyestrda hujjatga nisbatan qancha ortiqcha pul yozilgan?', ledger, [[1150,680,530]], 'SUM(B2:C2)-A2', [-60,0,150], 'Yozuvlar jamidan hujjatni ayiring.', '680 + 530 = 1 210. 1 210 − 1 150 = 60.'),
  ],
}

// Short checkpoints use their own data. They never expose a module exam item.
const checkpoint = {
  1: [
    choice('B4 dagi =A4+5 formulasi B7 ga ko‘chirildi. Qaysi katakka murojaat qiladi?', 'A7', ['A4','B7','A6'], 'Qator uchta pastga siljidi.', 'Nisbiy havola A4 dan A7 ga siljiydi.'),
    choice('Qaysi havolada faqat F ustuni mahkamlangan?', '$F8', ['F$8','$F$8','F8'], 'Ustun harfidan oldin $ bo‘lsin.', '$F8 da ustun o‘zgarmaydi, qator o‘zgarishi mumkin.'),
  ],
  2: [
    table('5010 hisobiga faqat yanvarda tushgan pulni toping.', accounts, [[5010,42,1],[5110,18,1],[5010,36,2],[5010,28,1]], 'SUMIFS(B2:B5,A2:A5,5010,C2:C5,1)', [42,88,106], both, 'Yanvar 1-oy. 42 + 28 = 70.'),
    table('5110 hisobining birinchi ikki oydagi jami kirimi qancha?', accounts, [[5110,65,1],[5010,25,2],[5110,75,2],[5110,50,3]], 'SUMIFS(B2:B5,A2:A5,5110,C2:C5,"<=2")', [115,165,190], '3-oyni chiqarib tashlang.', 'Birinchi ikki oy uchun 65 + 75 = 140.'),
  ],
  3: [
    table('Hujjatlar ro‘yxatida 54 raqami necha marta yozilgan?', ['Hujjat'], [[54],[45],[54],[55],[54],[45]], 'COUNTIF(A2:A7,54)', [2,4,6], '45 va 54 ni adashtirmang.', '54 birinchi, uchinchi va beshinchi o‘rinlarda. Jami 3 ta.'),
    table('17-raqamli hujjat «Lola» firmasida necha marta bor?', docs, [[17,'Sadaf'],[18,'Lola'],[17,'Lola'],[17,'Sadaf']], 'COUNTIFS(A2:A5,17,B2:B5,"Lola")', [2,3,4], both, 'Faqat bitta qatorda 17 va «Lola» birga kelgan.'),
  ],
  4: [
    table('Qaysi narx 204 kodiga tegishli?', price, [[201,135],[204,145],[203,155],[202,125]], 'VLOOKUP(204,A2:B5,2,0)', [125,135,155], exact, '204 ning qarshisida 145 turibdi.'),
    choice('Kod C ustunida, narx F ustunida. C:F oralig‘ida narx nechanchi ustun?', 4, [3,5,6], 'C ni 1 deb oling.', 'C, D, E, F ichida F to‘rtinchi.'),
  ],
  5: [
    table('Uch dona qalam va to‘rt dona daftar olindi. Jami qancha sarflandi?', purchase, [[3,12],[4,28]], 'SUMPRODUCT(A2:A3,B2:B3)', [132,112,160], pairs, '36 + 112 = 148.'),
    table('Birinchi buyurtmaga yana ikki dona qo‘shildi. Yangi jami qancha?', purchase, [[3,50],[2,70]], '(A2+2)*B2+A3*B3', [290,340,430], 'Birinchi qatordagi miqdorni 2 ga oshiring.', '5 × 50 + 2 × 70 = 390.'),
  ],
  6: [
    table('Kod 93 ga mos miqdorni chap ustundan toping.', ['Miqdor','Kod'], [[25,92],[35,94],[40,93],[55,95]], 'INDEX(A2:A5,MATCH(93,B2:B5,0))', [25,35,55], '93 bilan bir qatorni tanlang.', '93 uchinchi qatorda. Uning chapida 40 turibdi.'),
    table('Ro‘yxatdagi ikkinchi narx qaysi mahsulot kodiga tegishli?', reverse, [[41,701],[53,704],[66,702],[78,703]], 'INDEX(B2:B5,2)', [701,702,703], 'Kodlar tartib bilan yozilmagan.', 'Ikkinchi narx 53, kodi 704.'),
  ],
  7: [
    choice('=IFERROR(360/12,5) hisoblanganda qaysi son chiqadi?', 30, [5,12,0], 'Bo‘lishda xato bormi?', '360 ni 12 ga bo‘lsak 30. Zaxira qiymat kerak bo‘lmadi.'),
    choice('=IFERROR(48/0,8+2) da Excel nimani ko‘rsatadi?', 10, [8,0,48], 'Xatoda ikkinchi ifodani hisoblang.', '0 ga bo‘lib bo‘lmaydi. 8 + 2 = 10.'),
  ],
  8: [
    table('Nechta qarz kamida 5 kun kechikkan va summasi 100 dan katta?', debt, [[100,7],[110,5],[220,4],[160,8]], 'COUNTIFS(A2:A5,">100",B2:B5,">=5")', [1,3,4], '5 kun kiradi, 100 summa kirmaydi.', '110 va 160 summali ikki qarz mos keladi.'),
    table('Kechikish 3 kundan oshgan bo‘lsa, qarzning 10 foizini toping. Aks holda 0 oling.', debt, [[450,4]], 'IF(AND(A2>0,B2>3),A2/10,0)', [0,4,450], 'Avval kunlar sonini tekshiring.', '4 kun 3 kundan ko‘p. 450 ÷ 10 = 45.'),
  ],
  9: [
    choice('2 749 ni eng yaqin yuzlikka yaxlitlasak, nechaga teng bo‘ladi?', 2700, [2750,2800,3000], 'O‘nlik xonasiga qarang.', '49 soni 50 dan kichik. Yaqin yuzlik 2 700.'),
    choice('=ROUND(89/4,1) natijasi qanday?', 22.3, [22,22.2,22.25], 'Bir kasr xonasi qolsin.', '89 ÷ 4 = 22,25. Ikkinchi kasr xonasi 5, natija 22,3.'),
  ],
  10: [
    table('Hujjatdagi summa bilan ikkita yozuvning jami orasidagi farqni toping.', ledger, [[1470,850,620]], 'A2-B2-C2', [230,620,850], balance, '850 + 620 = 1 470. Farq 0.'),
    table('Hujjat 2 100 ga teng bo‘lishi kerak. Birinchi yozuvdan so‘ng ikkinchi yozuv qancha bo‘lishi kerak?', ['Hujjat','1-yozuv'], [[2100,875]], 'A2-B2', [1125,1275,1325], 'Hujjatdan birinchi yozuvni ayiring.', '2 100 − 875 = 1 225.'),
  ],
}

const entry = [
  choice('Excelda hisoblash formulasini qaysi belgi bilan boshlaysiz?', '=', ['$',':','%'], 'Katakka hisoblash buyrug‘ini bering.', 'Masalan, =2+3 natijasi 5 bo‘ladi.'),
  choice('C ustuni bilan 5-qator kesishgan katak qanday yoziladi?', 'C5', ['5C','C:5','C6'], 'Avval ustun harfini yozing.', 'C ustun va 5-qator birga C5 bo‘ladi.'),
  choice('A2 dan A6 gacha uzluksiz oraliqni qanday yozasiz?', 'A2:A6', ['A2+A6','A2*A6','A2-A6'], 'Boshlanish va oxirgi katak orasidagi belgini toping.', 'Ikki nuqta oraliqni bildiradi. A2:A6 ichida beshta katak bor.'),
  choice('Excelda miqdorni narxga ko‘paytirish uchun qaysi belgi kerak?', '*', ['/','+','^'], 'Klaviaturadagi ko‘paytirish belgisini tanlang.', '=A2*B2 bitta qatorning qiymatini hisoblaydi.'),
  choice('=SUM(18,12,5) formulasi qanday natija beradi?', 35, [30,25,40], 'SUM barcha qiymatlarni qo‘shadi.', '18 + 12 + 5 = 35.'),
]

// The final uses fresh situations and has no hints during the attempt.
const certification = {
  1: [
    choice('E3 da =$C3*D$1 yozilgan. Uni F5 ga ko‘chirsangiz, D$1 o‘rnida qanday havola turadi?', 'E$1', ['D$1','E$3','$E1'], null, 'F5 bir ustun o‘ngda. D ustuni E ga o‘tadi, 1-qator mahkamlangan.'),
    table('Ikki xarid uchun bitta kurs ishlating. Ikkalasi birga necha so‘m?', ['1-xarid ($)','2-xarid ($)','Kurs'], [[18,32,12600]], '(A2+B2)*$C$2', [226800,403200,625000], null, '18 + 32 = 50 dollar. Mahkamlangan kurs 12 600. Jami 630 000 so‘m.'),
  ],
  2: [
    table('Mayda ikkala hisobga kelgan pulni birga hisoblang.', accounts, [[5010,75,5],[5110,95,5],[5110,45,4],[5010,60,5]], 'SUMIF(C2:C5,5,B2:B5)', [170,135,275], null, 'May 5-oy. 75 + 95 + 60 = 230.'),
    table('Iyun oyida 5110 hisobiga 5010 hisobidan qancha ko‘p pul tushgan?', accounts, [[5010,90,6],[5110,85,6],[5110,65,6],[5010,30,7]], 'SUMIFS(B2:B5,A2:A5,5110,C2:C5,6)-SUMIFS(B2:B5,A2:A5,5010,C2:C5,6)', [30,150,240], null, 'Iyun 6-oy. 5110 ga 150, 5010 ga 90 kelgan. Farq 60.'),
  ],
  3: [
    { ...choice('Har bir firmada bir xil raqamni bir marta qoldirsak, jami nechta hujjat qoladi?', 3, [2,4,5], null, '«Nur»da 6 va 7, «Ziyo»da 6. Jami uchta turli hujjat.'),
      cols: docs, rows: [[6,'Nur'],[6,'Nur'],[6,'Ziyo'],[7,'Nur'],[7,'Nur']], formula: '=ROWS(UNIQUE(A2:B6))' },
    choice('=COUNTIFS(A2:A15,55,B2:B15,"Vodiy") natijasi 4 edi. Boshqa firmaning 55-raqamli hujjatini A15 va B15 bo‘sh kataklariga kiritsangiz, natija qanday bo‘ladi?', 4, [3,5,6], null, 'Firma nomi «Vodiy» emas. Yangi qator sanalmaydi.'),
  ],
  4: [
    table('Buyurtmada 63 kodli tovar uchun 310 yozilgan. Bu jadval narxidan qancha qimmat?', price, [[62,265],[63,285],[64,295]], '310-VLOOKUP(63,A2:B4,2,0)', [15,45,285], null, '63 kodining narxi 285. 310 − 285 = 25.'),
    choice('=VLOOKUP(81,A2:D6,3,0) mos kodni A5 katagida topdi. Qaysi katakdagi qiymat qaytadi?', 'C5', ['C3','B5','D5'], null, 'A dan boshlab uchinchi ustun C. Mos qator raqami 5.'),
  ],
  5: [
    table('Xarid uchun 1 000 ajratilgan. Barcha mahsulotni olgach, qancha pul qoladi?', purchase, [[6,65],[5,85]], '1000-SUMPRODUCT(A2:A3,B2:B3)', [815,610,575], null, 'Xarid 390 + 425 = 815. Qolgan pul 185.'),
    table('Har bir donaga 5 dan chegirma berildi. Endi jami qancha to‘laysiz?', purchase, [[4,80],[6,55]], 'SUMPRODUCT(A2:A3,B2:B3)-5*SUM(A2:A3)', [645,650,640], null, 'Asl xarid 650. 10 donaga chegirma 50. To‘lov 600.'),
  ],
  6: [
    table('O‘ngdagi kodlardan 29 va 26 ni toping. Ularning narxlari orasidagi farq qancha?', reverse, [[180,26],[225,28],[265,29]], 'INDEX(A2:A4,MATCH(29,B2:B4,0))-INDEX(A2:A4,MATCH(26,B2:B4,0))', [40,45,445], null, '29 kodi uchun 265, 26 uchun 180. Farq 85.'),
    choice('Qidirilayotgan kod B11 da. =MATCH(kod,B8:B15,0) shu kodni birinchi marta B11 da topsa, qanday son qaytadi?', 4, [3,5,11], null, 'B8 birinchi, B9 ikkinchi, B10 uchinchi va B11 to‘rtinchi.'),
  ],
  7: [
    choice('=IFERROR(120/0,15)*2 formulasida xato o‘rniga berilgan son ham ko‘paytiriladi. Natija qancha?', 30, [15,0,240], null, 'Nolga bo‘lishda IFERROR 15 ni beradi. Keyin 15 × 2 = 30.'),
    table('Bir dona narxiga 8 qo‘shing. Narx hisoblanmasa, uning o‘rniga 20 ishlating.', divide, [[288,8]], 'IFERROR(A2/B2,20)+8', [28,36,20], null, '288 ÷ 8 = 36. Xato bo‘lmadi. 36 + 8 = 44.'),
  ],
  8: [
    table('Kamida 30 kun kechikkan qarzlarni qo‘shing.', debt, [[310,29],[150,30],[280,32],[100,5]], 'SUMIF(B2:B5,">=30",A2:A5)', [280,740,150], null, '30 kun ham kiradi. 150 + 280 = 430.'),
    table('1 kundan 7 kungacha kechikkan qarzlar qancha? Ikkala chegara ham kiradi.', debt, [[170,0],[120,1],[210,7],[300,8]], 'SUMIFS(A2:A5,B2:B5,">=1",B2:B5,"<=7")', [120,500,630], null, '1 va 7 kunlik qarzlar olinadi. 120 + 210 = 330.'),
  ],
  9: [
    choice('Har biri 12,4 bo‘lgan ikkita qiymat avval alohida butun songa yaxlitlandi. Keyin qo‘shildi. Jami qancha?', 24, [25,24.8,26], null, 'Har biri 12 ga yaxlitlanadi. 12 + 12 = 24.'),
    choice('=ROUND(1537/8,2) natijasida bir dona narxi qancha bo‘ladi?', 192.13, [192.12,192.1,192.125], null, '1 537 ÷ 8 = 192,125. Uchinchi kasr xonasi 5. Natija 192,13.'),
  ],
  10: [
    table('Ikkala yozuv ham to‘g‘ri. Hujjatni qaysi summaga tuzatsak, farq nol bo‘ladi?', ledger, [[840,365,495]], 'SUM(B2:C2)', [820,840,875], null, 'Hujjat yozuvlar jamiga teng bo‘lishi kerak. 365 + 495 = 860.'),
    table('Birinchi yozuv ikki marta hisoblangan. Uni bir marta olib tashlasak, hujjatdan qancha qoldiq qoladi?', ['Hujjat','1-yozuv','Takror','2-yozuv'], [[1900,550,550,800]], 'A2-B2-D2', [0,1100,1350], null, 'Takror ustunini tashlab ketamiz. 1 900 − 550 − 800 = 550.'),
  ],
}

const basics = lessons.filter(l => isBasic(l.id))
function topic(lesson, questions, basicSet) {
  return questions.map(item => ({ ...item, id: lesson.id, title: lesson.title, basicSet }))
}
export function previousFinal() {
  return lessons.flatMap(l => isBasic(l.id) ? topic(l, certification[l.id], 'final') : [l])
}
export function finalQuestions() {
  return lessons.flatMap(l => isBasic(l.id) ? topic(l, certification[l.id], 'final') : extendedQuestions(l,'final'))
}
export function questionKind(title){
  return ({'Yakuniy imtihon':'final','Dars testi':'lesson','Darajani aniqlash':'entry','Oraliq sinov':'checkpoint'})[title] || 'module'
}
export function supplements(kind, group, catalog) {
  const ids=new Set(group.map(l=>l.id))
  return Object.keys(catalog).filter(k=>/^exam:\d+$/.test(k)).sort((a,b)=>Number(a.slice(5))-Number(b.slice(5))).flatMap(k=>{
    const a=catalog[k],id=Number(k.slice(5))
    if(!a || !Number.isFinite(a.n) || !a.q || !a.title)return []
    const scopes=a.scopes || ['lesson','module','checkpoint']
    if(!scopes.includes(kind) || (kind!=='final'&&!ids.has(id)))return []
    return [{id,title:a.title,q:a.q,n:a.n,formula:a.formula||'',tip:a.tip||'',basicSet:kind,extra:true,revision:a.revision}]
  })
}
export function selectQuestions(title, selected, catalog = {}) {
  const kind=questionKind(title)
  let group=selected, items
  if(kind==='final')items=finalQuestions()
  else if(kind==='entry'){
    group=basics.slice(0,5)
    items=entry.map((item,i)=>topic(basics[i],[item],'entry')[0])
  }else if(kind==='lesson'){
    const l=selected.at(-1)
    if(!l)return []
    if(builtIn(l.id)){
      group=[l]
      items=isBasic(l.id)?topic(l,[openers[l.id]||practiceQuestion(l),...course[l.id]],kind):extendedQuestions(l,kind)
    }else items=selected.map(x=>({...practiceQuestion(x),basicSet:kind}))
  }else items=selected.flatMap(l=>isBasic(l.id)
    ? topic(l,(kind==='module'?moduleExam:checkpoint)[l.id],kind)
    : builtIn(l.id)?extendedQuestions(l,kind):[{...practiceQuestion(l),basicSet:kind}])
  return items.concat(supplements(kind,group,catalog))
}
