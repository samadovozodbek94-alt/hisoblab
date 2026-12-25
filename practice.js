import { lab, variants, calc } from './engine.js'
import { practiceQuestion } from './quiz.js'

export const payments = [15, 24, 36, 48, 65, 112]
export const rate = 12700
export const paymentTotal = payments.reduce((total, value) => total + value, 0) * rate

// Extra exercises are tried on a copy, outside the graded spreadsheet.
const extra = {
  2: 'Boshqa oyga 5110 hisobidan yana bir kirim qo‘shing. 2-oyning jami o‘zgaradimi?',
  3: 'Bitta hujjat asl nusxa. Qolganlaridan nechtasi takroriy nusxa?',
  4: 'Qidirilayotgan kodni 99 ga almashtiring. Jadvalda 99 yo‘q. Aniq qidiruv qanday xabar beradi?',
  6: 'Ikkala ustunni birga belgilab, narx bo‘yicha saralang. 37 kodining narxi o‘zgardimi?',
  9: 'Dastlabki bo‘limlarga yaxlitlangan summani bering. Jami pul o‘zgarmasligi uchun oxirgisiga qancha qoladi?',
  10: 'Yozuvlarga topgan farqingizni qo‘shing. Endi jami hujjat summasiga tengmi?',
  12: 'Endi 100 ga teng to‘lovlarni ham sanang. Nechta bo‘ldi?',
  14: 'Yana bir kirimni eng katta kirimga tenglang. Endi nechta qator eng katta qiymatga ega?',
  16: 'Xaridni aynan 2 000 ga o‘zgartiring. Chegirma beriladimi?',
  18: 'Reja va haqiqiy natijani almashtiring. Farqning kattaligi o‘zgaradimi?',
  21: 'Eng qimmat mahsulotdan 10 dona kamroq oling. O‘rtacha narx qanday o‘zgaradi?',
  22: 'Excelda oxirgi narxni formuladagi oraliqdan chiqaring. Ikki ustun uzunligi teng bo‘lmasa, nima yuz beradi?',
  23: 'Excelda B ustunini faqat 1 lar ko‘rinadigan qilib filtrlang. Bo‘sh katakka =SUBTOTAL(109,A2:A5) yozing. Natijani javobingiz bilan solishtiring.',
  25: 'Farq manfiy bo‘lsa, qaysi summa kattaroq bo‘ladi — xaridlar jamimi yoki hujjatdagi summami?',
  27: 'Bo‘sh katakka 3 yozing va formulada tartib raqami o‘rniga shu katakni ko‘rsating. Qaysi to‘lov chiqadi?',
  29: 'Hajm 275 o‘rniga 250 bo‘lsa, qaysi tarif ishlaydi?',
  30: 'Uchinchi qatorni saqlab, ustun raqamini 1 ga almashtiring. Qaysi qiymat chiqadi?',
  36: 'Excelda tanlov katagiga faqat 1, 2 yoki 3 kiritish mumkin bo‘lsin. 4 ni kiritib sinang.',
  37: 'Sotuv narxini bazaviy narxga tenglang. Qo‘shimcha tushum qancha bo‘ladi?',
  40: 'PAY o‘rniga PAYMENT yozing. Chiziqchadan keyingi raqamlarni qanday ajratasiz?',
  42: 'Ism boshiga ham bo‘sh joy qo‘shing. TRIM dan keyin uzunlik o‘zgaradimi?',
  47: 'Excelning «Данные» menyusida noto‘g‘ri kiritilgan oylarni doira bilan belgilang. Qaysi oylar ajraldi?',
  49: 'Dastlabki qatorlar sonidan qolgan qatorlarni ayiring. Nechta takror o‘chdi?',
  52: 'Ikkinchi eng katta summaning ID sini toping. Saralashdan oldin ham shu ID bo‘lganmi?',
  53: '80 va 140 ni ham qo‘shing. Yangi jami qanchaga o‘sdi?',
  56: 'Barcha hududlar savdosini qo‘shing. Natija jamlama jadvaldagi umumiy summaga tengmi?',
  57: 'Yil uchun yangi ustun qo‘shing. Faqat bitta yilni tanlab, mart oyining jamini qayta toping.',
  62: 'Yana bitta tushum qo‘shing. Jami o‘zgarmasa, formula yangi qatorni ham qamrab olganini tekshiring.',
  63: 'Qarzlarni 1–30 kun, 31–60 kun va 61 kun yoki undan ko‘p kechikkanlarga ajrating. Har bir guruh uchun jami qarzni toping.',
  64: 'Kirim va chiqim jadvallarini bitta davr filtri bilan bog‘lang. Davrni almashtirsangiz, ikkisi ham yangilanadimi?',
  69: 'Xodim oladigan pulga ushlanma va bo‘nakni qayta qo‘shing. Dastlabki summa chiqdimi?',
  73: 'Qolgan yuk vaznini toping. Ikki yukning yetkazish haqini qo‘shib, jami xarajat bilan solishtiring.',
  74: 'Bir dona tannarxini dona soniga ko‘paytiring. Jami xarajat qaytdimi?',
  78: 'Ikki xarajat bo‘nakdan ko‘p bo‘lsa, qancha qo‘shimcha pul kerak bo‘ladi?',
  81: 'Yakuniy qoldiq 0 bo‘lishi uchun kredit qancha bo‘lishi kerak?',
  83: 'O‘z kapitaliga ikkala qarzni qo‘shing. Aktivlar summasi qaytdimi?',
  87: '«Jami» qatorini ham qo‘shib ko‘ring. Javobingiz qanchaga oshdi?',
  94: 'Bir xil hujjat raqami ostida ikki xil mahsulot bo‘lsa, ikkala yozuvni ham saqlash kerakmi?',
  96: 'Power Query qadamlarini ko‘ring. Sarlavha bir marta olinganmi? Birinchi ID saqlanganmi?',
  100: 'Chetdagi bo‘sh joyni Text.Trim, satr uzilishini Text.Clean bilan olib tashlang. Natijalarni taqqoslang.',
  102: 'Bitta fayldagi ustun nomini o‘zgartiring. Fayllar birlashganda qayerda bo‘sh qiymat paydo bo‘ldi?',
  103: 'Ikkala ro‘yxatdagi ID lar bir xil turda saqlanganini tekshiring. Masalan, ikkisi ham matn bo‘lsin.',
  104: 'Endi aksincha tekshiring. Hisobda bor, lekin bankda yo‘q kodlar nechta?',
  105: 'O‘ng ro‘yxatdagi har bir harfni bir marta qoldiring. Endi nechta juftlik chiqadi?',
  107: 'Bitta qatordagi dona sonini o‘chiring. Bu qatorni qanday topasiz?',
  112: 'Har bir buyurtma ID sini bir marta sanang. Buyurtmalar soni yozuvlar sonidan qancha farq qiladi?',
  115: 'Ikki ustunni alohida jamlab, jamilarni ko‘paytiring. Nega bu usul boshqa natija berdi?',
  116: 'Tushum 0 bo‘lsa, DIVIDE yordamida natija o‘rniga 0 chiqaring.',
  117: 'Filtrdan Buxoroni tanlang. Samarqand uchun yozilgan o‘lchov qanday natija beradi?',
  118: 'A hududi savdosini jami savdoga bo‘ling. Ulushni foizda ko‘rsating.',
  122: 'Buyurtmalar sonini mahsulot qatorlari soni bilan solishtiring. Ular nima uchun farq qiladi?',
  126: 'Grafikni oy o‘rniga savdo summasi bo‘yicha saralang. Oylar tartibi qanday o‘zgardi?',
  129: 'Avval hududlar bo‘yicha, keyin oylar bo‘yicha jamlang. Ikkala usulda ham bir xil jami chiqdimi?',
  130: 'Aprel savdosini ham qo‘shing. Natija birinchi chorak jamidan qancha katta?',
  134: 'Hududni tanlang. Ikkala kartadan qaysi biri o‘zgardi? Sababini bir gap bilan yozing.',
  138: 'VBA da Cells yordamida topgan ustuningizning birinchi katagi manzilini chiqaring.',
  141: 'Endi bittadan son tashlab qo‘shing. VBA da buning uchun Step 2 ni sinang.',
  142: 'Ro‘yxat orasiga bo‘sh qator kiriting. To‘lgan kataklar soni bilan oxirgi qator raqami qanday farq qiladi?',
  143: 'Bo‘sh katakka SUM formulasini yozing. Natija makros javobiga tengmi?',
  146: 'SELECT dan keyin DISTINCT qo‘shing. Qaysi ID endi bir marta chiqadi?',
  149: 'Hech bir yozuv topilmasa, COALESCE yordamida bo‘sh qiymat o‘rniga 0 chiqaring.',
  150: 'COUNT(*) bilan barcha yozuvlarni sanang. Bu son turli ID lar sonidan qancha ko‘p?',
  152: 'Endi har bir sotuvni alohida tekshiring. WHERE summa > 120 qaysi yozuvlarni qoldiradi?',
  154: 'WHERE m.id IS NULL sharti bilan mijoz topilmagan savdolarni chiqaring. Nechta qator qoldi?',
  158: 'Bir donadan hech narsa qolmasa, doimiy xarajatlarni qoplash mumkinmi?',
  162: 'Qarzni bugun to‘lash kerak. Pul va zaxiradan qaysi birini darhol ishlatish mumkin?',
  163: 'Bugungi qiymatga bir yillik foizni qo‘shing. Kelajakdagi summa qaytdimi?',
  164: 'Foiz stavkasini oshiring. Loyihaning bugungi qiymati oshdimi yoki kamaydimi?',
  170: 'Faqat bankda yoki faqat hisobda bor yozuvlarni toping. Ikkala ro‘yxatni alohida varaqlarga saqlang.',
  173: 'Har oy foydasini o‘sha oyning savdosiga bo‘ling. Ikki foizni diagrammada taqqoslang.',
  178: 'Hisobotga hudud tanlash filtrini qo‘shing. Hudud almashganda bajarilish foizi ham yangilanadimi?',
  180: 'Yana bir oyni qo‘shing. Yangi qoldiqni tekshiring va portfolioga yangilangan hisobot bilan uchta xulosa kiriting.',
}

export function morePractice(l, a) {
  return (!l.lab && extra[l.id]) || a.challenge
}

// Keep the grading engine's full set of probes. Only learner-facing examples
// need to preserve the story (dates, flags, a repeated payment, etc.).
// Examples that need a deliberate change of code, category, text or scale.
// Each explanation refers to the replacement value, never the original answer.
const guided = {
  13:['A2',100,'Musbat cheklar 100, 80 va 90. Ularni qo‘shib, uchga bo‘ling.'],
  21:['B2',31,'10 × 31 + 20 × 40 + 30 × 55 = 2 760. Xarajatni 60 donaga bo‘ling.'],
  24:['B2',975,'975 dan 750 ni ayiring. 225 ni avvalgi 750 ga bo‘lib, 100 ga ko‘paytiring.'],
  32:['A4',70,'70 kodi A4 da topildi. B4 dagi 350 olinadi, xatoga mo‘ljallangan −9 ishlatilmaydi.'],
  34:['A3',95,'125 dan katta ikkita son qoldi. Ulardan keyin 125 joylashadi.'],
  38:['A2','00007319','Matn shaklidagi kodning boshidagi to‘rtta nolni ham sanang.'],
  39:['A2','4010-UZS','Chapdan 4 belgini oling. Chiziqchani qo‘shmang.'],
  40:['A2','PAY-0278','O‘ngdagi 0278 ni songa o‘tkazganda boshlang‘ich nol tushib qoladi.'],
  41:['A2','UZ-731-B','Birinchi uch belgi UZ-. To‘rtinchi belgidan boshlab uchta raqamni oling.'],
  42:['A2','Olim   Saidov','4 harf, bitta bo‘sh joy va 6 harfni qo‘shing.'],
  48:['A6','Karta','Takrorlangan Bank va Karta nomlarini bir martadan, Naqdni bir marta sanang.'],
  50:['A8','','Oxirgi ID o‘chirildi. A2 dan A7 gacha yozuvlar qoldi.'],
  51:['A2','UZ;28;A;900;USD;01','Beshta ajratgichga birni qo‘shing.'],
  54:['A3','Matn','A3 dagi matnni COUNT sanamaydi. Nol, 42 va 7 son bo‘lgani uchun hisobga kiradi. COUNTA matnni ham sanab 4 beradi.'],
  65:['B2',320,'320 ni 320 + 220 + 100 ga bo‘ling va foizga o‘tkazing.'],
  74:['B2',1600,'18 400 ga 1 600 ni qo‘shing. Jami xarajatni 160 donaga bo‘ling.'],
  86:['A6','Jami','A3, A4 va A5 da «Satr» qolgan. Jami qatorlarini hisobga olmang.'],
  88:['A2',1234567,'Olti nol eng kam uzunlikni belgilaydi. Uzunroq sonning raqamlari kesilmaydi.'],
  96:['A7','','Oxirgi bo‘sh qatorni sanamang. Qolgan beshta qiymatdan sarlavhani ayiring.'],
  97:['A2','036','036 va 014 matnlarini sonlarga aylantiring. 36 ga 14 ni qo‘shing.'],
  98:['A2','B;12;UZS;Chiqim','Uchta ajratgich to‘rtta maydonni ajratadi.'],
  99:['A3',850,'2 150 va 850 tiyin jami 3 000 tiyin. So‘mga o‘tkazish uchun 100 ga bo‘ling.'],
  100:['A6',' A ','TRIM dan so‘ng A2, A3, A5 va A6 da A qoladi.'],
  101:['A2','TOS-22-5110','Ikki chiziqcha matnni uch bo‘lakka ajratadi.'],
  103:['B5','A','A, B, C va D harflarining har biri ikkala ro‘yxatda ham bor.'],
  104:['B3','X','B mos tushadi. A, C, D va E uchun mos yozuv yo‘q.'],
  105:['B4','D','A uchun ikki, B va C uchun bittadan moslik bor. D chapda yo‘q.'],
  111:['A8','A','D o‘rniga A keldi. A, B va C ni bittadan sanang.'],
  112:['A7','','Oxirgi bo‘sh yozuvni tashlang. X va Z takrorlari alohida buyurtmalar.'],
  113:['A8','Q','R o‘rniga Q keldi. M, N, P va Q ni bittadan sanang.'],
  116:['A2',130,'130 va 110 ni jamlang. 240 ni 600 ga bo‘lib, foizga o‘tkazing.'],
  124:['A3','K','A2, A3, A4 va A6 dagi xaridlar K ga tegishli.'],
  125:['B2',960,'960 ni 640 ga bo‘ling. 1,5 baravar natijani foizga aylantiring.'],
  126:['A3',210,'Eng katta qiymat 210. A2 birinchi oy bo‘lsa, A3 ikkinchi oyga mos.'],
  133:['A2',900,'900 dan 600 ni ayiring. Foydani 600 ga bo‘lib, foizga o‘tkazing.'],
  142:['A7','','A7 bo‘sh. A6 dagi ID oxirgi yozuv, sarlavha ham satr hisobiga kiradi.'],
  146:['A6','','Oxirgi yozuvni olib tashlang. Takroriy ID ham alohida savdo hisoblanadi.'],
  150:['A7','X','Faqat X, Y va K turli qiymatlar bo‘lib qoldi.'],
  151:['A6','A','A va D takrorlarini birlashtiring. A, C va D guruhlari qoladi.'],
  152:['B5',110,'Hududlar bo‘yicha 155, 130 va 135 chiqadi. Har biri 120 dan katta.'],
  154:['A7','','Oxirgi savdo yozuvini chiqarib tashlang. Har qolgan savdo chap birlashmada bir martadan chiqadi.'],
  161:['A2',31000,'31 000 dan 4 000 ni ayiring. Qolgan 27 000 ni 6 yilga taqsimlang.'],
  163:['A2',3450,'Kelajakdagi 3 450 ni 1,15 ga bo‘ling.'],
  176:['A2',400,'400 ning 15 foizi 60. Uni tannarxga qo‘shing.'],
  178:['B3',940,'860 + 940 ni 800 + 700 ga bo‘ling. Nisbatni foizga o‘tkazing.'],
  179:['B2',1500,'250 ortiqcha xarajatni rejadagi 1 250 ga bo‘lib, 100 ga ko‘paytiring.']
}

export function newExamples(l, base) {
  if (!l.lab && guided[l.id]) {
    const [change,v,reason]=guided[l.id]
    const grid={...base.grid,[change]:v}
    return [{...base,grid,n:calc(base.fx,grid),change,reason}]
  }
  return variants(base).filter(a => {
    const k = a.change, v = a.grid[k]
    if (!(typeof v === 'number' && v > 0 && Number.isInteger(a.n))) return false
    if (l.lab) return true
    switch (l.id) {
      case 23: return k[0] !== 'B' || v === 1
      case 6: return k[0] === 'A'
      case 28: case 119: case 120: return k[0] === 'B'
      case 94: return k !== 'B2'
      case 135: return k !== 'B4'
      case 55: return k !== 'B3'
      case 70: return k !== 'B3'
      default: return true
    }
  })
}

const fmt = n => n.toLocaleString('ru-RU')
function newSolution(id, a, rows) {
  const g = a.grid
  const sum = values => values.length === 1 ? 'Faqat ' + fmt(values[0]) + ' shartga mos keladi.'
    : values.map(fmt).join(' + ') + ' = ' + fmt(a.n) + '.'
  const first = rows.map(r => r[0])
  const sorted = values => [...values].sort((x, y) => y - x)
  const count = values => values.join(', ') + ' — jami ' + a.n + ' ta.'
  const difference = (x, y) => fmt(x) + ' − ' + fmt(y) + ' = ' + fmt(a.n) + '.'
  const { A2: x, B2: y } = g
  switch (id) {
    case 3: case 33: {
      const matches = rows.flatMap(([a, b], i) =>
        (id === 3 ? a === 12 && b === 'Atlas' : a === 4 && b === 15) ? [i + 2] : [])
      return 'Excelda mos qator raqamlari — ' + matches.join(', ') + '. Jami ' + a.n + ' ta.'
    }
    case 4: return 'A4 da 25 kodi bor. Shu qatordagi B4 da narx ' + g.B4 + '.'
    case 6: return 'B3 da 37 kodi bor. Uning chapidagi A3 da narx ' + g.A3 + '.'
    case 7: return x + ' ÷ ' + y + ' = ' + a.n + '. Bu safar nolga bo‘lish xatosi yo‘q.'
    case 8: return 'Qarz ' + x + ', kechikish ' + y + ' kun. Ikkalasi ham 0 dan katta, shu sababli qarzni olamiz.'
    case 9: return fmt(x) + ' ÷ ' + y + ' ≈ ' + fmt(x / y) + '. Yaxlitlasak, ' + fmt(a.n) + ' chiqadi.'
    case 12: return count(first.filter(v => v > 100))
    case 14: case 148: return sorted(first).join(', ') + '. Eng katta son ' + a.n + '.'
    case 15: return x + ' va ' + y + ' orasida kichigi ' + a.n + '.'
    case 16: return fmt(x) + ' ≥ 2 000. Chegirma ' + fmt(x) + ' × ' + y + ' ÷ 100 = ' + fmt(a.n) + '.'
    case 17: return (x ? 'Naqd pul' : 'Karta') + ' bilan to‘lash mumkin. Bitta usul ishlagani uchun javob 1.'
    case 18: return difference(Math.max(x,y), Math.min(x,y))
    case 19: case 20: return Math.floor(x/y) + ' ta quti to‘ladi. ' + x + ' − ' + Math.floor(x/y) + ' × ' + y + ' = ' + x%y + ' dona ortadi.'
    case 27: return 'Birinchi to‘lov A2 da. To‘rtinchi to‘lov A5 da, u ' + g.A5 + ' ga teng.'
    case 28: return 'Fevral B ustunida. B3 dagi tushum ' + g.B3 + '.'
    case 29: return '275 soni 250 va 500 orasida. B4 katagidagi tarif ' + g.B4 + '.'
    case 30: return 'Sarlavhadan keyingi uchinchi qator Excelda 4-qator. B4 dagi son ' + g.B4 + '.'
    case 35: case 52: return sorted(first).join(', ') + '. ' + (id === 35 ? 'Uchinchi' : 'Ikkinchi') + ' summa ' + a.n + '.'
    case 36: return '3 yuqori narxni bildiradi. D2 da ' + g.D2 + ' yozilgan.'
    case 43: case 75: case 140: case 177: return id === 43 ? difference(y, x) : difference(x, y)
    case 46: return count(first.filter(v => v < 0))
    case 47: return count(first.filter(v => v >= 1 && v <= 12))
    case 49: case 90: case 123: return count([...new Set(first)])
    case 61: {
      const values = rows.map(r => r[1])
      return difference(Math.max(...values), Math.min(...values))
    }
    case 127: return sum(sorted(rows.map(r => r[1])).slice(0, 2))
    case 131: return sum(sorted(first).slice(0, 3))
    case 147: return count(first.filter(v => v > 150))
    case 153: return count(first.filter(code => rows.some(r => r[1] === code)))
    case 155: return count(first.filter(v => v > 0))
    case 159: return fmt(x) + ' ÷ ' + y + ' ≈ ' + fmt(x/y) + '. To‘liq qoplash uchun ' + a.n + ' dona kerak.'
    case 169: return first.join(' + ') + ' − ' + y + ' = ' + a.n + '.'
    case 136: return 'B2 ga A2 dagi ' + x + ' soni o‘zgarishsiz ko‘chiriladi.'
    case 174: return rows[0].map((v, i) => i ? (v < 0 ? ' − ' : ' + ') + fmt(Math.abs(v)) : fmt(v)).join('') + ' = ' + a.n + '.'
  }
  const filters = {
    2: ([code, , month]) => code === 5110 && month === 2,
    11: ([method]) => method === 'Naqd',
    23: ([, flag]) => flag === 1,
    53: ([v]) => v > 80 && v < 140,
    56: ([city]) => city === 'Buxoro',
    57: ([month]) => month === 3,
    60: ([name]) => name === 'Rom',
    63: ([days]) => days > 30,
    87: ([type]) => type === 'Satr',
    106: ([branch]) => branch === 'B',
    108: ([ext]) => ext === 'xlsx',
    117: ([city]) => city === 'Samarqand',
    120: ([month]) => month <= 4,
    128: ([area]) => area === 'B' || area === 'D',
    129: ([, month]) => month === 2,
    168: ([days]) => days > 60,
  }
  if (filters[id]) {
    const col = [23, 53].includes(id) ? 0 : id === 129 ? 2 : 1
    return sum(rows.filter(filters[id]).map(row => row[col]))
  }
  if ([5, 22, 25, 107, 115, 156].includes(id)) {
    return rows.map(([x, y]) => fmt(x) + ' × ' + fmt(y)).join(' + ') +
      (id === 25 ? ' − ' + fmt(g.C2) : '') + ' = ' + fmt(a.n) + '.'
  }
  if (id === 141) return sum(Array.from({length: g.B2 - g.A2 + 1}, (_, i) => g.A2 + i))
  if (id === 26) return '17 kodi birinchi marta ' + a.n + '-o‘rinda uchraydi.'
  if (id === 45) return g.A2 + '–' + g.B2 + '-yanvar oralig‘ida dam olish kunlarini chiqarib tashlasak, ' + a.n + ' ish kuni qoladi.'
  if (id === 44) return g.A2 + '-yilning ' + g.B2 + '-oyida ' + a.n + ' kun bor.'
  if (id === 55) return sum([g.B2, g.B3, g.B5])
  if (id === 119) return fmt(g.B3) + ' × 6 = ' + fmt(a.n) + '.'
  // Expand straightforward arithmetic and SUM ranges from the active cells.
  if (/^[A-D0-9()+*/:.-]+$/.test(a.fx.replaceAll('SUM(', '('))) {
    const expression = a.fx.replace(/SUM\(([A-D])(\d+):([A-D])(\d+)\)/g, (_, c, r, d, t) => {
      const values = []
      for (let i = +r; i <= +t; i++)
        for (let j = c.charCodeAt(0); j <= d.charCodeAt(0); j++)
          values.push(fmt(g[String.fromCharCode(j) + i] ?? 0))
      return '(' + values.join(' + ') + ')'
    }).replace(/[A-D]\d+/g, k => g[k] < 0 ? '(' + fmt(g[k]) + ')' : fmt(g[k]))
      .replaceAll('*', ' × ').replaceAll('/', ' ÷ ').replaceAll('-', ' − ').replace(/(?<! )\+(?! )/g, ' + ')
    return expression + ' = ' + fmt(a.n) + '.'
  }
  return ''
}

export function practiceTask(l, a = lab(l)) {
  const item = practiceQuestion(l)
  const task = {
    ...item,
    extra: morePractice(l, a),
    hint: item.hint || a.why,
    n: a.n,
  }
  if (!l.lab) task.q = task.q.replaceAll('ni tanlang.', 'ni yozing.')
  if (!l.lab && l.id === 3) task.solution = 'Excel jadvalining 2-, 5- va 6-qatorlarida «Atlas» va 12 birga yozilgan. Jami 3 ta.'
  if (!l.lab && l.id === 28) task.q = '2-qatorda oy raqami, 3-qatorda tushum berilgan. Fevralda qancha pul tushgan?'
  if (!l.lab && l.id === 30) task.q = 'Sarlavhadan keyingi uchinchi qatorda «Amal» qiymati qancha?'
  if (!l.lab && l.id === 100) task.solution = 'Excel jadvalining 2-, 3- va 5-qatorlarida bo‘sh joylarni olib tashlasak, A qoladi. Jami 3 ta.'
  if (l.lab) task.solution = ''
  if (!a.change) return task
  task.rows = item.rows.map((row, r) => row.map((_, c) => a.grid['ABCD'[c] + (r + 2)]))
  if (a.reason) {
    task.solution = a.reason+' Natija '+a.n+(task.unit||'')+'.'
    task.hint = a.why
    if(l.id===146)task.q='6-qatordagi savdo olib tashlandi. A2:B5 dagi savdolar uchun SELECT id FROM savdo nechta satr qaytaradi?'
    if(l.id===154)task.q='A7 dagi savdo olib tashlandi. A2:A6 dagi savdolar mijozlar bilan LEFT JOIN qilinsa, natijada nechta qator chiqadi?'
    return task
  }
  task.solution = l.lab ? '' : newSolution(l.id, a, task.rows)
  if (!l.lab) {
    const { A2: start, B2: end } = a.grid
    if (l.id === 7) task.q = 'Jami qiymatni dona soniga bo‘ling. Bir dona mahsulot qancha turadi? Bo‘lish imkonsiz bo‘lsa, −5 yozing.'
    if (l.id === 26) task.q = '17 kodi ro‘yxatda birinchi marta nechanchi o‘rinda uchraydi?'
    if (l.id === 44) task.hint = end === 2 ? 'Fevral uchun yil kabisa yili ekanini tekshiring.' : '3-oy mart. Taqvimdan mart oyining oxirgi sanasini toping.'
    if (l.id === 45) task.hint = '5-yanvar dushanba. Sanashni jadvaldagi boshlanish kunidan boshlang.'
    if (l.id === 138) {
      task.q = start + '-ustundan ' + end + ' ustun o‘ngga o‘tsangiz, nechanchi ustunga kelasiz?'
      task.hint = 'Boshlang‘ich ustun raqamiga siljish sonini qo‘shing.'
    }
    if (l.id === 141) task.q = start + ' dan ' + end + ' gacha barcha butun sonlarni qo‘shing. Ikkala chetdagi sonni ham oling. Jami qancha?'
  }
  return task
}

export function checkNumber(text, answer, unit = '') {
  const value = text.replace(/\s/g, '').replace(/[−–]/g, '-').replace(',', '.')
  const number = unit === '%' ? value.replace(/%$/, '') : value
  return !!number && Math.abs(Number(number) - answer) < 1e-6
}
