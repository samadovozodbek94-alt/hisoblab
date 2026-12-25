import { lab, calc, rus } from './engine.js'
import { practiceTask } from './practice.js'

// Second calculation for each dataset. Formula and instruction stay together.
const alternate = new Map(`
11 SUMIF(A2:A5,"<>Naqd",B2:B5) Naqd bo‘lmagan to‘lovlarni jamlang.
12 COUNTIF(A2:A6,">=100") Kamida 100 bo‘lgan to‘lovlarni sanang.
13 AVERAGEIF(A2:A6,">=0") Manfiy cheklarni chiqaring, nolni qoldiring va o‘rtacha qiymatni toping.
14 MAX(A2:A5)-MIN(A2:A5) Eng katta va eng kichik kirim farqini toping.
15 MAX(A2-B2,0) Limitni to‘liq ishlatsangiz, qancha qarz qoladi? Ortiqcha to‘lov bo‘lmasa, manfiy qiymat chiqmasin.
16 IF(A2>=2000,A2*(1-B2/100),A2) Kamida 2 000 lik xaridga chegirma qo‘llang va to‘lovni toping.
17 IF(AND(A2=1,B2=1),1,0) Ikkala usul ham ishlasa 1, aks holda 0 chiqaring.
18 B2-A2 Haqiqiy natijadan rejani ayiring. Ishorani saqlang.
19 MOD(A2,B2) To‘liq qutilardan tashqarida qolgan donalarni toping.
20 INT(A2/B2) Qoldiqni hisobga olmay, to‘liq qutilarni sanang.
21 SUMPRODUCT(A2:A4,B2:B4) Uch xaridga sarflangan jami pulni hisoblang.
22 SUMPRODUCT(A2:A4,B2:B4)-A2*B2 Birinchi buyurtmani bekor qiling. Qolgan ikkitasining qiymatini hisoblang.
23 SUMIF(B2:B5,0,A2:A5) Filtr yashirgan, ya’ni 0 belgili summalarni jamlang.
24 B2-A2 O‘sish summasini pulda toping.
25 SUMPRODUCT(A2:A3,B2:B3) Hujjatni tekshirish uchun ikkala xaridning to‘g‘ri jamini hisoblang.
26 MATCH(55,A2:A6,0) 55 kodi ro‘yxatda nechanchi o‘rinda?
27 INDEX(A2:A6,2) Ikkinchi to‘lovni INDEX bilan toping.
28 HLOOKUP(3,A2:C3,2,0) Uchinchi oy tushumini gorizontal qidiruv orqali toping.
29 VLOOKUP(165,A2:B5,2,1) Hajm 165 bo‘lsa, undan oshmagan eng yaqin quyi chegaraning tarifini oling.
30 INDEX(A2:B4,2,1) Matritsaning ikkinchi ma’lumot qatori va birinchi ustuni kesishgan qiymatni oling.
31 ABS(A2-B2) Bank va kassadagi qoldiqlar farqini ishorasiz hisoblang.
32 IFERROR(VLOOKUP(30,A2:B4,2,0),-9) 30 kodini qidiring. Topilmasa −9 chiqaring.
33 COUNTIF(B2:B5,15) Barcha filiallarda 15-raqamli hujjatlarni sanang.
34 RANK(A2,A2:A6,1) Birinchi savdo miqdori o‘sish tartibida nechanchi o‘rinda?
35 LARGE(A2:A6,2) Eng katta ikkinchi summani aniqlang.
36 CHOOSE(2,B2,C2,D2) Tanlovni 2 deb oling va asosiy narxni CHOOSE orqali chiqaring.
37 B2*C2 Sotuv narxi bo‘yicha jami tushumni hisoblang.
38 LEN(VALUE(A2)) Kodni songa aylantirgach, nechta raqam qoladi?
39 VALUE(LEFT(A2,2)) Kodning boshidagi ikkita raqamdan son hosil qiling.
40 VALUE(RIGHT(A2,2)) Oxirgi ikki raqamni son sifatida chiqaring.
41 VALUE(MID(A2,4,2)) Birinchi chiziqchadan keyingi ikkita raqamni oling.
42 LEN(A2)-LEN(TRIM(A2)) Matn tozalanganda nechta ortiqcha bo‘sh joy o‘chadi?
43 DATE(2026,5,B2)-DATE(2026,5,A2)+1 May oyidagi ikkala sanani ham qo‘shib, kunlarni sanang.
44 DAY(EOMONTH(DATE(A2,B2,1),1)) Jadvaldagi oydan keyingi oy uzunligini kunlarda toping.
45 B2-A2+1-NETWORKDAYS(DATE(2026,1,A2),DATE(2026,1,B2)) 2026-yil yanvaridagi shu oraliqda nechta shanba va yakshanba bor?
46 COUNTIF(A2:A6,"<=0") Nol va manfiy qoldiqlarni birga sanang.
47 COUNTIF(A2:A6,"<1")+COUNTIF(A2:A6,">12") Oy raqami sifatida qabul qilib bo‘lmaydigan qiymatlarni sanang.
48 COUNTIF(A2:A6,"Bank") Bank orqali qilingan operatsiyalarni sanang.
49 COUNTA(A2:A7)-SUMPRODUCT(1/COUNTIF(A2:A7,A2:A7)) Har koddan bittadan saqlansa, nechta ortiqcha yozuv o‘chiriladi?
50 MAX(A2:A8) Eng katta ID raqamini toping.
51 LEN(A2)-LEN(SUBSTITUTE(A2,";","")) Matndagi nuqtali vergullar sonini hisoblang.
52 LARGE(A2:A5,3) Kamayish tartibida uchinchi summani oling.
53 COUNTIFS(A2:A6,">80",A2:A6,"<140") 80 dan katta va 140 dan kichik qiymatlarni sanang.
54 COUNTIF(A2:A7,">0") Nollar va bo‘sh kataklarni chiqarib, musbat sonlarni sanang.
55 SUM(B2:B5) Takrorlar o‘chirilishidan oldingi jami summani hisoblang.
56 SUMIF(A2:A4,"Navoiy",B2:B4) Navoiy savdosini alohida hisoblang.
57 SUMIF(A2:A5,4,B2:B5) Aprel oyidagi summalarni jamlang.
58 ABS(B2-A2) Ikki oy orasidagi o‘zgarish miqdorini ishorasiz oling.
59 A2-B2 Faqat birinchi savdoning yalpi foydasini toping.
60 SUMIF(A2:A4,"Eshik",B2:B4) Eshik savdosidan tushgan pulni jamlang.
61 LARGE(B2:B5,2) Diagrammada ikkinchi baland ustun qiymatini toping.
62 SUM(A2:A4) Oxirgi qator qo‘shilishidan avvalgi jamini toping.
63 SUMIF(A2:A5,"<=30",B2:B5) Kechikish muddati 30 kundan oshmagan qarzlarni jamlang.
64 A3-B3 Panelda faqat ikkinchi davrning sof kirimini chiqaring.
65 B3/SUM(B2:B4)*100 B filialining jami savdodagi ulushini foizda toping.
66 B2+C2 Ta’til va kasallik kunlarining jami sonini toping.
67 A2/B2 Bir ish kuniga to‘g‘ri keladigan haqni hisoblang.
68 A2*(1+B2/100) Mukofot bilan birga jami haqni toping.
69 A2-B2 Bo‘nakni hisobga olishdan avval ushlanmadan keyingi summani toping.
70 SUM(B2:B4) Bank orqali jami qancha to‘langanini hisoblang.
71 SUM(B2:B4) Boshlang‘ich qoldiqni qo‘shmay, faqat kirimni jamlang.
72 B2-C2 Sotilgan miqdordan qaytarilganini ayirib, sof chiqimni hisoblang.
73 A2/C2 Bir birlik vazn uchun transport xarajatini toping.
74 B2/C2 Bir donaga to‘g‘ri keladigan yetkazish haqini toping.
75 B2-A2 Sanalgan miqdordan daftar qoldig‘ini ayiring. Ishorani saqlang.
76 A2+B2-C2 Faqat birinchi mijozning yakuniy qarzini toping.
77 A2+B2 To‘lovdan oldin yetkazib beruvchiga qancha qarz bo‘lgan?
78 B2+C2 Bo‘nakdan sarflangan jami summani toping.
79 SUM(B2:B4) Hujjat bo‘yicha to‘langan uchta summani jamlang.
80 SUM(A2:A4) Jurnaldagi debet aylanmasini jamlang.
81 B2-C2 Boshlang‘ich qoldiqsiz debet va kredit aylanmalari farqini toping.
82 C2-B2 Kredit aylanmasidan debet aylanmasini ayiring.
83 B2+C2 Qisqa va uzoq muddatli qarzlar jamini hisoblang.
84 A2-B2 Davr xarajatlarini ayirishdan avval yalpi foydani toping.
85 SUM(B2:B3)-SUM(C2:C3) Boshlang‘ich qoldiqsiz sof pul oqimini hisoblang.
86 COUNTA(A2:A7)-COUNTIF(A2:A7,"Satr") Ma’lumot satri bo‘lmagan qatorlarni sanang.
87 SUMIF(A2:A4,"Jami",B2:B4) Faqat «Jami» qatorlaridagi summani toping.
88 LEN(TEXT(A2,"000000"))-LEN(A2) Olti xonali ko‘rinishga o‘tganda boshiga nechta nol qo‘shiladi?
89 SUM(B2:B4) Kartadagi kredit aylanmasini jamlang.
90 COUNTA(A2:A6)-SUMPRODUCT(1/COUNTIF(A2:A6,A2:A6)) Har bir STIR bir marta qolsa, nechta yozuv o‘chadi?
91 ABS(A3-B3) Ikkinchi operatsiyada bank va 1C farqini ishorasiz oling.
92 SUM(B2:B4) Kassadan jami qancha sarflangan?
93 A2*C2 Dollarlarni yangi kursda so‘mga aylantiring.
94 SUM(B2:B5) Dublikatni o‘chirishdan oldin provodkalar jamini hisoblang.
95 ABS(A2-B2) Yopilishdagi farqni ishorasiz toping.
96 COUNTA(A2:A7) Sarlavha satrini ham qo‘shib, import qilingan qatorlarni sanang.
97 ABS(VALUE(A2)-VALUE(A3)) Matnlarni songa aylantiring va farq modulini oling.
98 LEN(A2)-LEN(SUBSTITUTE(A2,";","")) CSV satrida nechta ajratkich bor?
99 A2/100 Faqat birinchi to‘lovni tiyindan so‘mga o‘tkazing.
100 COUNTIF(A2:A6,"A") Tozalashdan oldin aynan A ga teng kataklarni sanang.
101 LEN(A2)-LEN(SUBSTITUTE(A2,"-","")) Koddagi chiziqchalarni sanang.
102 SUM(B2:B3) Faqat dastlabki ikki faylni birlashtiring. Nechta qator chiqadi?
103 SUMPRODUCT(--(COUNTIF(B2:B5,A2:A5)=0)) Chap ro‘yxatning o‘ng tomonda topilmagan kodlarini sanang.
104 SUMPRODUCT(COUNTIF(B2:B3,A2:A6)) Hisobda mavjud bank kodlarini sanang.
105 COUNTIF(B2:B6,A2) Chapdagi birinchi kod o‘ng jadvalda necha marta uchraydi?
106 SUMIF(A2:A5,"A",B2:B5) A filialining guruhlangan summasini toping.
107 A2*B2 Yangi hisoblangan ustunning birinchi qiymatini toping.
108 SUMIF(A2:A5,"csv",B2:B5) Faqat CSV fayllaridagi satrlar jamini hisoblang.
109 A2+B2 Xato qatorlarini o‘chirishdan oldingi qatorlar sonini toping.
110 SUM(B2:B4) Bankdan yuklangan summalarni jamlang.
111 COUNTA(A2:A8) Mijozlar takrorini ham qo‘shib barcha xaridlarni sanang.
112 COUNTIF(A2:A7,"X") Faqat X yozuvlarini sanang.
113 COUNTA(A2:A9)-SUMPRODUCT(1/COUNTIF(A2:A9,A2:A9)) Mijozlarning birinchi xarididan keyingi takroriy xaridlar sonini toping.
114 MAX(A2:A5) Eng yirik savdo summasini oling.
115 A3*B3 SUMX hisobidagi ikkinchi qator hissasini toping.
116 A2/B2*100 Faqat birinchi qator marjasini foizda hisoblang.
117 SUMIF(A2:A4,"Buxoro",B2:B4) Filtrni Buxoroga o‘tkazing va savdoni jamlang.
118 SUMIF(A2:A4,"A",B2:B4) Filtrni olib tashlashdan avval faqat A hududi savdosini hisoblang.
119 VLOOKUP(11,A2:B4,2,0)*4 11 kodli mahsulotdan 4 dona sotilsa, tushumni toping.
120 SUMIF(A2:A6,"<=3",B2:B6) Yil boshidan mart oxirigacha tushumni hisoblang.
121 A2+B2 Takroriy satrlarni olib tashlamasdan ikki varaqni birlashtiring. Nechta qator bo‘ladi?
122 MAX(B2:B4) Eng ko‘p mahsulot qatoriga ega buyurtmada nechta qator bor?
123 COUNTA(A2:A8)-SUMPRODUCT(1/COUNTIF(A2:A8,A2:A8)) O‘lcham jadvalini tuzishda nechta ortiqcha kod o‘chiriladi?
124 COUNTIF(A2:A7,"T") T mijozining xaridlarini sanang.
125 B2-A2 Haqiqiy natijadan rejani ayiring. Farqni pulda toping.
126 MAX(A2:A6) Grafikdagi eng yuqori savdo qiymatini toping.
127 LARGE(B2:B5,2) Savdo bo‘yicha ikkinchi filial summasini oling.
128 SUMIF(A2:A5,"B",B2:B5) Filtrda faqat B hududi qolsa, savdo qancha bo‘ladi?
129 SUMIF(B2:B5,1,C2:C5) Matritsada birinchi oy savdosini jamlang.
130 SUM(B2:B3) Birinchi ikki oy savdosini hisoblang.
131 LARGE(A2:A6,1)+LARGE(A2:A6,2) Top N qiymatini 2 ga o‘zgartiring. Ikki yetakchi jamini toping.
132 A3-B3 Ikkinchi savdodan olingan foydani hisoblang.
133 A2-B2 Rentabellik uchun kerak bo‘lgan foyda summasini toping.
134 MAX(B2:B4) Eng katta tushumga ega hududning savdosini aniqlang.
135 SUM(B2:B4) Paneldagi qiymatlar jamini hisoblang.
136 A2*2 Makros A2 ni ikki baravar qilib B2 ga yozadi. Natijani hisoblang.
137 A2*A2*A2 Range orqali olingan sonning kubini toping.
138 A2-B2 Boshlang‘ich ustundan jadvaldagi qadam sonicha chapga o‘ting. Ustun raqamini toping.
139 A2-B2 O‘zgaruvchidan qo‘shimcha miqdorni ayirsak nima qoladi?
140 IF(A2>B2,1,0) Qarz limitdan katta bo‘lsa 1, aks holda 0 chiqaring.
141 B2-A2+1 Ikkala chegarani ham qo‘shib, sikl necha marta bajarilishini toping.
142 COUNTA(A2:A7) Sarlavhasiz ID lar sonini hisoblang.
143 MAX(A2:A5) WorksheetFunction.Max qanday natija qaytaradi?
144 A2-B2 Shu miqdorda yuqoriga siljisangiz, qaysi qatorga kelasiz?
145 MAX(B2:B4) Eng uzun varaqdagi satrlar sonini toping.
146 SUM(B2:B6) SELECT SUM(summa) FROM savdo natijasini hisoblang.
147 SUMIF(A2:A6,">150") WHERE shartidan o‘tgan 150 dan katta summalarni jamlang.
148 MIN(A2:A5) ORDER BY summa ASC bo‘yicha birinchi summani toping.
149 COUNT(A2:A5) COUNT(summa) nechta sonli qiymatni qaytaradi?
150 COUNTA(A2:A7) DISTINCT ishlatmasdan barcha ID yozuvlarini sanang.
151 SUMIF(A2:A7,"A",B2:B7) GROUP BY natijasida A hududining jami qancha bo‘ladi?
152 SUM(B2:B3) A hududi uchun HAVING filtri qo‘llanishidan oldingi jamini toping.
153 SUMPRODUCT(--(COUNTIF(B2:B4,A2:A6)=0)) Mijozlar jadvalida mos kodi topilmagan savdolarni sanang.
154 SUMPRODUCT(COUNTIF(B2:B3,A2:A7)) INNER JOIN ishlatilsa, nechta mos qator qoladi?
155 SUMIF(A2:A6,">0") Musbat qarzlar guruhidagi summalarni jamlang.
156 A2*B2 Birinchi mahsulotning reja tushumini hisoblang.
157 A2*(B2+10) Ishlab chiqarish 10 donaga oshsa, jami o‘zgaruvchan xarajat qancha?
158 B2+C2 Bir dona uchun material va mehnat xarajatini jamlang.
159 ROUNDUP((A2+500)/B2,0) Doimiy xarajat 500 ga oshsa, kamida nechta mahsulot sotish kerak?
160 A2-B2-10 Sotuv 10 donaga kamaysa, xavfsizlik zaxirasi qancha qoladi?
161 A2-B2 Amortizatsiya hisoblanadigan jami qiymatni toping.
162 A2+B2+C2 Majburiyatlarni ayirishdan avval joriy aktivlarni jamlang.
163 A2-A2/(1+B2/100) Kelajakdagi summadan bugungi qiymatni ayiring.
164 B2/(1+C2/100) Dastlabki xarajatni ayirmasdan tushumning bugungi qiymatini toping.
165 A2*C2 Yangi narx bilan jami tushumni hisoblang.
166 SUM(B2:B4) Xodimlarning jami ushlanmasini hisoblang.
167 SUM(B2:B4) Uch omborga kelgan mahsulotlarni jamlang.
168 SUMIF(A2:A5,"<=60",B2:B5) 60 kundan oshmagan qarzlarni jamlang.
169 SUM(A2:A4) Budjet bilan solishtirishdan oldin barcha talablarni jamlang.
170 SUM(A2:A4) Bank bo‘yicha tushumlarni jamlang.
171 SUM(B2:B4) Kredit aylanmasi bo‘yicha jami summani hisoblang.
172 B2+C2 Faqat zaxira va bankdagi pulni jamlang.
173 SUM(B2:C3) Ikki oy tannarxi va xarajatlarini birga jamlang.
174 A2+B2 Dastlabki ikki faoliyatdan sof oqimni toping.
175 A2-A2*B2/100 Hisoblangan foizni asosiy summadan ayiring.
176 A2*B2/100 Sotuv narxidagi ustama miqdorini toping.
177 MIN(A2,B2) Tannarx va sof qiymatdan kichigini oling.
178 SUM(B2:B3)-SUM(A2:A3) Panelda haqiqiy natija jamidan reja jamini ayiring.
179 B2-A2 Byudjetdan oshgan summani pulda toping.
180 A2+B2-C2 Birinchi oy yakunidagi pul qoldig‘ini hisoblang.
`.trim().split('\n').map(line=>{
  const [,id,fx,q]=line.match(/^(\d+) (\S+) (.+)$/)
  return [+id,{fx,q}]
}))

export const builtIn = id => Number.isInteger(id) && id >= 1 && id <= 180
const fmt = v => typeof v === 'string' ? v : v.toLocaleString('ru-RU',{maximumFractionDigits:3})
const range = (n,fn) => Array.from({length:n},(_,i)=>fn(i))
const fixed = {23:'B',28:'ABC',29:'A',32:'A',34:'',36:'A',57:'A',63:'A',102:'A',119:'A',120:'A',129:'B',130:'A',168:'A'}
const rotate = (a,n) => a.map((_,i)=>a[(i+n)%a.length])
function scenario(id, grid, k) {
  const g={...grid}
  if (!k) return g
  const column=(col,values)=>values.forEach((v,i)=>{g[col+(i+2)]=v})
  const data=(...values)=>values.forEach((v,i)=>{g['ABCD'[i]+'2']=v})
  const shift=(col)=>column(col,rotate(Object.keys(grid).filter(c=>c[0]===col&&c[1]!=='1').map(c=>grid[c]),k))
  const pick=items=>items[(k-1)%items.length]
  const code=(size)=>String(10000000+1379*k+id).slice(-size)
  for(const [c,v] of Object.entries(grid)){
    if(c[1]==='1'||typeof v!=='number'||fixed[id]?.includes(c[0]))continue
    g[c]=v===0?0:v+Math.sign(v)*k*(1+(c.charCodeAt(0)+Number(c.slice(1)))%4)
  }
  switch(id){
    case 12: case 147: column('A',range(5,i=>(id===12?100:150)+((i*3+k)%7-3)*(k+5)));break
    case 13: column('A',[30+3*k,0,45+3*k,60+3*k,-k]);break
    case 15: data(350+25*k,500-8*k);break
    case 16: data(1600+125*k,5+k);break
    case 17: data(k%2,k===13?1:Math.floor(k/2)%2);break
    case 19:case 20:data(135+13*k,9+k);break
    case 21:column('A',[5,10,15]);column('B',[18+3*k,30+3*k,42+3*k]);break
    case 23:column('B',rotate([1,1,0,0],k));break
    case 24:case 125:case 179:data(500+100*k,(5+k)*(102+k*2));break
    case 26:column('A',rotate([55,20+k,17,50+k,80+k],k));break
    case 28:g.A3=80+7*k;g.B3=100+9*k;g.C3=150+k*5;break
    case 32:if(k%3)g.A4=70;break
    case 33:column('A',rotate([4,3,4,4],k));column('B',[15,15,k%2?13:15,10+k]);break
    case 34:column('A',[125,95+6*k,160+k,50+k,145+2*k]);break
    case 36:g.A2=1+k%3;break
    case 37:data(200+k,210+2*k,20+k);break
    case 38:g.A2='0'.repeat(1+k%4)+code(3+k%3);break
    case 39:g.A2=code(4)+'-USD';break
    case 40:g.A2='INV-'+code(4);break
    case 41:g.A2='UZ-'+code(3)+'-K';break
    case 42:g.A2=pick(['Aziz','Kamol','Sardor','Dilnoza','Anvar'])+' '.repeat(2+k%4)+pick(['Olim','Bek','Ali']);break
    case 43:case 45:data(1+k%10,14+k%15);break
    case 44:data(2023+k,1+k%12);break
    case 46:case 155:column('A',range(5,i=>((i+k)%6-2)*(k+3)));break
    case 47:column('A',[k,13+k,k%3,12,2+k]);break
    case 48:column('A',rotate(['Bank','QR','Naqd',k%2?'Bank':'Karta',k%3?'QR':'Bank'],k));break
    case 49:case 90:case 123:for(const [c,v] of Object.entries(grid))if(typeof v==='number')g[c]=v+k*10
      g.A3=k%2?g.A2:g.A2+8;break
    case 50:case 142:for(const c of Object.keys(grid))if(c!=='A1')g[c]=grid[c]+10*k;break
    case 51:case 98:case 101:g.A2=range(2+k%5,i=>String.fromCharCode(65+i)+k).join(id===101?'-':';');break
    case 53:column('A',[70+k,83+k,110+k,145+k,135-k]);break
    case 54:column('A',[0,10+k,k%2?'':k,30+k,'',k%3?7+k:'']);break
    case 55:g.B4=g.B3;break
    case 65:column('B',[200+k*5,140-k*5,160]);break
    case 66:data(22+k%5,1+k%3,2+k%4);break
    case 67:data(22*(180000+5000*k),22,12+k%11);break
    case 73:data(1200+120*k,20+2*k,120);break
    case 74:data((100+k)*150,1500,150);break
    case 86:column('A',k===13 ? ['Sarlavha','Satr','Satr','Jami','Satr','Satr'] : k===14 ? ['Satr','Jami','Satr','Jami','Satr','Sarlavha'] : rotate(['Sarlavha','Satr',k%2?'Satr':'Jami','Satr',k%3?'Satr':'Jami','Jami'],k));break
    case 87:g.B2=g.B3+g.B4;break
    case 88:g.A2=Number(code(2+k%4));break
    case 94:g.B3=g.B2;break
    case 97:column('A',['0'+(25+k),'0'+(10+k*2)]);break
    case 100:column('A',rotate([' A ','A',k%2?' B':' A','B ',k%3?'A ':'A'],k));break
    case 103:case 104:case 105:shift('A');g.B2='Z'+k;g.A3=k%2?g.B2:'Y'+k;break
    case 111:case 112:case 113:case 124:case 150:case 151:shift('A');g.A3=pick(['X','K','A','T','Z']);break
    case 116:column('A',[60+2*k,90+3*k]);column('B',[200,300]);break
    case 126:column('A',rotate([130+k,165+k,220+k,95+k,140+k],k));break
    case 133:data((15+k)*(115+k),100*(15+k));break
    case 138:data(6+k,1+k%5);break
    case 141:data(1+k,6+k+k%4);break
    case 153:case 154:column('A',rotate([10,12,12,13,15,...(id===154?[16]:[])],k).map(x=>x+k*10));column('B',(id===154?[10,k%2?12:16]:[10,k%2?12:13,k%3?15:17]).map(x=>x+k*10));break
    case 161:data(3000+6*(3000+100*k),3000,6);break
    case 163:data((100+5+k)*(20+k),5+k);break
    case 164:data(1450+25*k,(100+5+k)*(20+k),5+k);break
    case 178:column('A',[600,400]);column('B',[620+10*k,430+10*k]);break
  }
  return g
}

const rounded = n=>Math.round(n*1000)/1000
function exercise(l,k,second=false) {
  const a=lab(l), t=practiceTask(l,a), grid=scenario(l.id,a.grid,k)
  let {fx,q}=second?alternate.get(l.id):{fx:a.fx,q:t.q}
  if(!second && l.id===138)q='Boshlang‘ich ustundan ko‘rsatilgan qadam sonicha o‘ngga o‘ting. Ustun raqami qancha?'
  if(!second && l.id===141)q='Jadvaldagi boshlanish va oxirgi son orasidagi barcha butun sonlarni jamlang. Ikkala chegara ham kiradi.'
  if(!second && l.id===44)q='Jadvaldagi yil va oy bo‘yicha oyning oxirgi kun raqamini toping.'
  if(!second && l.id===34)q='Birinchi savdo qiymati kamayish tartibida nechanchi o‘rinda turadi?'
  if(!second && l.id===18)q='Reja va natija orasidagi farqni musbat son sifatida toping.'
  if(!second && l.id===26)q='17 kodi A2 dan boshlab sanalganda nechanchi o‘rinda?'
  const n=calc(fx,grid)
  if (!second && l.id===37)q='Har bir donaning sotuv narxidan bazaviy narxni ayirib, jami qo‘shimcha tushumni toping.'
  if (!second && l.id===89)q='Kartadagi jami debetdan jami kreditni ayiring.'
  const functions=[...new Set(fx.match(/[A-Z]+(?=\()/g)||[])]
  const hint=second||k ? (functions.length ? 'Mos funksiya' + (functions.length>1?'lar':'') + ' — '+functions.join(', ')+'. ' : '')+
    'Jadvaldagi '+[...new Set(fx.match(/[A-D]\d+/g)||[])].join(', ')+' kataklariga e’tibor bering.' : t.hint
  return {grid,fx,n,q,hint,title:l.title}
}
function contrast(a,mode,limit) {
  const gap=Math.max(1, Math.round(Math.abs(a.n)*0.16))
  const sign=(Math.abs(Math.floor(a.n))+a.fx.length)%2?1:-1
  const target=limit ?? rounded(a.n+sign*gap)
  const check=mode==='flag'
  const fx=check?'IF(('+a.fx+')>'+target+',1,0)':'('+a.fx+')-('+target+')'
  return {...a,fx,n:calc(fx,a.grid),title:check?'Chegarani tekshirish':'Hisobotdagi farq',
    q:a.q+' '+(check?'Natija '+fmt(target)+' dan katta bo‘lsa 1, aks holda 0 yozing.':'Natijadan hisobotdagi '+fmt(target)+' ni ayiring.'),
    hint:check?'Hisobni IF ichida chegara bilan solishtiring.':'Dastlabki hisobni qavsga oling. Ayirish tartibini saqlang.'}
}
// Keep a meaningful yes/no boundary inside the attainable result range.
const limits={17:0,26:3,42:12,44:30,49:4,54:4,88:6,100:3,111:4,112:5,113:4,124:2,151:4,154:5}
export function extraWork(l,legacy=false) {
  const a=exercise(l,0), b=exercise(l,1,true)
  const c=exercise(l,2)
  const start=rounded(a.n)
  const fx='('+c.fx+')-('+start+')'
  const change={...c,fx,n:calc(fx,c.grid),title:'O‘zgarish',q:c.q+' Bu safar natijadan dastlabki '+fmt(start)+' qiymatini ayiring. Ishorani saqlang.',hint:'Avval yangi jadvaldan natijani toping. Undan avvalgi qiymatni ayiring.'}
  if (l.id===17 && !legacy) {
    const z=exercise(l,4), fx='IF(OR(A2=1,B2=1),10,0)'
    return [a,{...b,title:'Boshqa shart'},change,contrast(exercise(l,3,true),'delta'),
      {...z,fx,n:calc(fx,z.grid),title:'To‘lov imkoniyati',q:'Naqd yoki karta orqali to‘lash mumkin bo‘lsa 10 ball, ikkala usul ham yopiq bo‘lsa 0 ball yozing. 1 usul ochiqligini bildiradi.',hint:'OR bilan usullarni tekshiring, IF bilan 10 yoki 0 ni qaytaring.'}]
  }
  return [a,{...b,title:'Boshqa shart'}, change,
    contrast(exercise(l,3,true),'delta'),contrast(exercise(l,4), 'flag',legacy?undefined:limits[l.id])]
}

function alternatives(a) {
  const values=Object.entries(a.grid).filter(([key,v])=>key[1]!=='1'&&typeof v==='number').map(([,v])=>v)
  const sum=values.reduce((x,y)=>x+y,0), n=a.n
  const guesses=[]
  if(a.fx.includes(')-(') && a.title==='Hisobotdagi farq'){
    const [x,y]=a.fx.slice(1,-1).split(')-(')
    if(x && y && !isNaN(Number(y))){
      const options=[-n,Number(y),rounded(n+Number(y)),Math.abs(n)*2,-Math.abs(n)*2,0,1,-1,2,3]
      return [...new Set(options.filter(v=>v!==n))].slice(0,3)
    }
  }
  const add=v=>{if(Number.isFinite(v) && rounded(v)!==rounded(n)&& !guesses.includes(rounded(v)))guesses.push(rounded(v))}
  if (/^(COUNT|MATCH|LEN|RANK|SUMPRODUCT\(1\/)/.test(a.fx)) {
    for (const x of [n-1,n+1,n-2,n+2,n+3]) if(x>=0)add(x)
  }
  if (n<0)add(-n)
  if(a.fx.includes('-')&&values.length>1)add(Math.abs(values[0]-values[1]))
  if (values.length>1) {add(sum);add(sum-values[0]);add(sum-values.at(-1))}
  for(const v of values) add(v)
  // Use common omitted rows, swapped signs and other values before scale-based fallbacks.
  if (!/^(COUNT|MATCH|LEN|RANK|SUMPRODUCT\(1\/)/.test(a.fx)) {
    for (const v of values) if (v>0 && v<Math.abs(n)) {add(n-v);add(n+v)}
    if (values.length===2) {add(values[0]-values[1]);add(values[1]-values[0]);add(values[0]*values[1])}
    const likely=guesses.filter(x=>n===0 || (Math.abs(x/n)>=0.4 && Math.abs(x/n)<=1.8)).sort((x,y)=>Math.abs(x-n)-Math.abs(y-n))
    if(likely.length>=3)return likely.slice(0,3)
  }
  const step=Math.max(1,10**(Math.floor(Math.log10(Math.abs(n)||1))-1))
  for(const x of [1,-1,2,3,-2,4,5]) if(n<0||n+step*x>=0)add(n+step*x)
  return guesses.sort((a,b)=>Math.abs(a-n)-Math.abs(b-n)).slice(0,3)
}

// Only offer formulas that give distinct results for this exact table.
function formulaChoices(a) {
  const out=[], seen=new Set([rounded(a.n)])
  const offer=fx=>{
    if(out.length===3)return
    try {
      const value=rounded(calc(fx,a.grid))
      if(!seen.has(value)){seen.add(value);out.push('='+fx)}
    }catch{}
  }
  const f=a.fx
  for(const m of f.matchAll(/([A-D])(\d+):([A-D])(\d+)/g)) {
    const [,c,i,d,j]=m
    if (+j-+i>=2) for(const [x,y] of [[+i+1,j],[i,j-1],[i,j-2],[+i+2,j]]) {
      const from=c+i+':'+d+j
      offer(f.replaceAll(from,c+x+':'+d+y))
    }
  }
  for (const [from,to] of [['">','"<'],['"<','">'],['"<=','"<'],['">=','">'],['"Naqd"','"Bank"'],['"Satr"','"Jami"'],['"Bank"','"QR"'],['OR(','AND('],['AND(','OR('],['LEFT(','RIGHT('],['RIGHT(','LEFT('],['COUNTA(','COUNT('],['MIN(','MAX('],['MAX(','SUM('],['SUM(','MIN('],['SUMIF(','AVERAGEIF(']]) {
    if(f.includes(from))offer(f.replace(from,to))
  }
  for(const m of f.matchAll(/"(?:[^"]*)"|(?<![A-Z0-9])\d+(?![A-Z0-9])/g)){
    if(m[0][0]==='"') continue
    for(const x of [+m[0]+1,+m[0]-1])if(x>0)offer(f.slice(0,m.index)+x+f.slice(m.index+m[0].length))
  }
  for (const [from,to] of [['SUM(','MAX('],['SUM(','MIN('],['MAX(','MIN('],['MIN(','MAX('],['>','<'],['>=','>'],['<=','<'],['-','+'],['+','-'],['*','/'],['/','*'],['LEFT','RIGHT'],['RIGHT','LEFT']]) {
    if(!f.includes('"') && f.includes(from))offer(f.replace(from,to))
  }
  const refs=Object.keys(a.grid).filter(c=>c[1]!=='1' && typeof a.grid[c]==='number')
  if (!f.includes(':'))for (const m of f.matchAll(/[A-D]\d+/g))
    for(const c of refs)offer(f.slice(0,m.index)+c+f.slice(m.index+m[0].length))
  if (refs.length) {
    const r=refs[0]
    for(const op of ['+','-','*'])offer('('+f+')'+op+r)
  }
  for(const x of ['+1','-1','*2','+2','/2','-2','+3'])offer('('+f+')'+x)
  return out
}
function question(l,kind,a,prompt,asFormula=false) {
  const cols=lab(l).cols
  const rows=range(Math.max(...Object.keys(a.grid).map(c=>+c.slice(1)))-1,i=>cols.map((_,j)=>a.grid['ABCD'[j]+(i+2)]))
  const formula='='+a.fx
  return {id:l.id,title:l.title,basicSet:kind,cols,rows,formula,
    q:prompt, n:asFormula?formula:a.n,wrong:asFormula?formulaChoices(a):alternatives(a),
    hint:kind==='final'?null:a.hint,solution:a.q+' '+formula+' → '+fmt(a.n)+'.'}
}
export function extendedQuestions(l,kind) {
  const make=(a,prefix,asFormula=false)=>question(l,kind,a,prefix+' '+a.q,asFormula)
  const base=k=>exercise(l,k), other=k=>exercise(l,k,true)
  const result=(a,word)=>question(l,kind,a,word+' ='+a.fx+' formulasi qanday natija beradi?')
  const choose=(a,label)=>make(a,label+' Qaysi formula topshiriqni bajaradi?',true)
  const name=l.title+' · '
  function audit(a){
    const gap=Math.max(1,Math.round(Math.abs(a.n)*0.12))
    const proposed=rounded(a.n+gap*((l.id%3)-1))
    const labels=['To‘g‘ri','Hisobotda '+fmt(gap)+' ga kam','Hisobotda '+fmt(gap)+' ga ko‘p','Hisobotda '+fmt(2*gap)+' ga ko‘p']
    const n=labels[proposed===a.n?0:proposed<a.n?1:2]
    const item=make(a,name+'Hisobotda '+fmt(proposed)+' ko‘rsatilgan.')
    return {...item,q:item.q+' Hisobotni baholang.',n,wrong:labels.filter(v=>v!==n),solution:item.solution+' '+n+'.'}
  }
  switch(kind) {
    case 'lesson': return [
      make(base(0),name+'Asosiy hisob.'),
      make(other(5),name+'Shartni o‘zgartiramiz.'),
      choose(base(6),name+'Formulani tanlash.'),
      result(other(7),name+'Jadval bo‘yicha'),
      make(contrast(base(8),'delta'),name+'Tekshiruv.'),
    ]
    case 'module': return [
      audit(base(9)),
      choose(other(10),name+'Ikkinchi hisobot.'),
    ]
    case 'checkpoint': return [
      result(l.id===17?{...base(11),q:'Ikkala usul bo‘yicha ishlayotgan imkoniyatlar sonini toping.',fx:'A2+B2',n:2}:base(11),name+'Nazorat jadvalida'),
      make(contrast(other(12),'delta'),name+'Tuzatish.'),
    ]
    case 'final': return [
      l.id===17 ? result({...other(13),q:'Kamida bitta usul ishlasa 10, aks holda 0 chiqaring.',fx:'IF(OR(A2=1,B2=1),10,0)',n:10},name+'Yakuniy hisobda') : make(other(13),name+'Yakuniy hisob.'),
      result(contrast(base(14),'delta',l.id===54?4:undefined),name+'Hisobotni solishtirishda'),
    ]
  }
}
