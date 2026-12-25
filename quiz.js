import { lab, rus } from './engine.js'

// Each lesson has a practice dataset and a separate final exam question.
// These prompts refer only to the built-in practice datasets.
const practice = {
  1: ['Dollarni so‘mga almashtirsangiz, qancha so‘m olasiz?', 'Kurs bir dollar necha so‘m turishini bildiradi.', '300 × 12 700 = 3 810 000 so‘m.'],
  2: ['2-oyda 5110 hisobiga jami qancha pul tushgan?', 'Hisob raqami ham, oy ham mos kelgan qatorlarni tanlang.', 'Birinchi va oxirgi qator mos keladi. 125 + 40 = 165.'],
  3: ['«Atlas» firmasida 12-raqamli hujjat necha marta uchraydi?', 'Ikkala shartni bir qatorda tekshiring.', '1-, 4- va 5-qatorlarda «Atlas» va 12 birga kelgan.'],
  4: ['Kodi 25 bo‘lgan mahsulot qancha turadi?', 'Kod ustunidan 25 ni izlang.', '25 kodi bilan bir qatorda 315 yozilgan.'],
  5: ['Uch turdagi mahsulot uchun jami qancha to‘laysiz?', 'Har bir qatorda dona sonini narxga ko‘paytiring. Keyin natijalarni qo‘shing.', '4 × 120 + 6 × 210 + 8 × 95 = 480 + 1 260 + 760 = 2 500.'],
  6: ['Kodi 37 bo‘lgan mahsulotning narxi qancha?', 'Kodni o‘ng ustundan, narxni chap ustundan toping.', 'Ikkinchi qatorda 37 kodi yonida 95 turibdi.'],
  7: ['Bir dona narxini toping. Bo‘lishning iloji bo‘lmasa, −5 ni tanlang.', 'Jami qiymatni dona soniga bo‘ling.', '750 ni 0 ga bo‘lib bo‘lmaydi. Shartga ko‘ra javob −5.'],
  8: ['Qarz ham, kechikkan kunlar soni ham 0 dan katta bo‘lsa, qarz miqdorini tanlang. Boshqa hollarda 0 ni tanlang.', 'Ikkala sonni ham 0 bilan solishtiring.', '640 ham, 5 ham musbat. Shu sababli qarz miqdorini olamiz.'],
  9: ['Pulni bo‘limlarga teng taqsimlang. Har biriga qancha tegadi? Eng yaqin butun songa yaxlitlang.', 'Jami pulni bo‘limlar soniga bo‘ling.', '2 500 ÷ 6 ≈ 416,67. Eng yaqin butun son 417.'],
  10: ['Hujjatdagi summadan uchta yozuv summasini ayirsangiz, qancha qoladi?', 'Avval uchta yozuvni qo‘shing.', '640 + 870 + 800 = 2 310. Qoldiq 2 400 − 2 310 = 90.'],
  11: ['Naqd pulda jami qancha to‘langan?', 'Faqat «Naqd» yozilgan qatorlarni oling.', '85 + 155 = 240.'],
  12: ['Nechta to‘lov 100 dan katta?', '100 ning o‘zini sanamang.', '121, 110 va 230 shartga mos. Jami 3 ta.'],
  13: ['Faqat 0 dan katta cheklarni oling. Ularning o‘rtacha qiymati qancha?', 'Tanlangan cheklarni qo‘shib, ularning soniga bo‘ling.', '(70 + 80 + 90) ÷ 3 = 80.'],
  14: ['Eng katta kirim qancha?', 'Kirimlarni bir-biri bilan taqqoslang.', '490 qolgan uchala kirimdan ham katta.'],
  15: ['Bugun qarzdan ko‘p ham, limitdan ortiq ham to‘lay olmaysiz. Eng ko‘pi bilan qancha to‘laysiz?', 'Ikki sonning kichigini oling.', 'Qarz 380, limit esa 650. Qarzni to‘liq yopish uchun 380 kifoya.'],
  16: ['Xarid kamida 2 000 bo‘lsa, jadvaldagi foiz bo‘yicha chegirma beriladi. Chegirma summasi qancha?', 'Xarid summasini foizga ko‘paytirib, 100 ga bo‘ling.', '2 400 ≥ 2 000. Chegirma 2 400 × 8 ÷ 100 = 192.'],
  17: ['1 — to‘lash mumkin, 0 — mumkin emas. Kamida bitta usul ishlasa 1 ni, ikkalasi ham ishlamasa 0 ni tanlang.', 'Jadvalda 1 borligini tekshiring.', 'Naqd ham, karta ham 0. Hech bir usul ishlamayapti.'],
  18: ['Reja va haqiqiy natija o‘rtasidagi farq qancha?', 'Katta sondan kichigini ayiring.', '820 − 745 = 75.'],
  19: ['Mahsulotlarni qutilarga joylasangiz, nechta quti to‘liq to‘ladi?', 'Sig‘im bir qutiga nechta mahsulot sig‘ishini bildiradi.', '10 ta qutiga 150 dona ketadi. Qolgan 4 dona yana bir qutini to‘ldirmaydi.'],
  20: ['Qutilarni to‘ldirgandan keyin nechta mahsulot ortib qoladi?', 'Dona sonini sig‘imga bo‘lgandagi qoldiqni toping.', '9 × 16 = 144. Demak, 145 − 144 = 1 dona ortadi.'],
  21: ['Uch marta har xil narxda xarid qildingiz. Bir dona mahsulot o‘rtacha qanchaga tushdi?', 'Jami xarajatni jami dona soniga bo‘ling.', '10 × 25 + 20 × 40 + 30 × 55 = 2 700. Jami 60 dona. 2 700 ÷ 60 = 45.'],
  22: ['Uchta buyurtmaning umumiy qiymati qancha?', 'Har bir buyurtma uchun sonini narxga ko‘paytiring. Natijalarni qo‘shing.', '5 × 11 + 7 × 14 + 8 × 22 = 55 + 98 + 176 = 329.'],
  23: ['Faqat 1 bilan belgilangan summalarni qo‘shing. Jami qancha?', '1 bo‘lsa, summani qo‘shing. 0 bo‘lsa, qatorni o‘tkazib yuboring.', '45 va 65 yonida 1 bor. 70 va 30 yonida 0 bor, ularni olmaymiz. 45 + 65 = 110.'],
  24: ['Summa avvalgisiga nisbatan necha foizga oshdi?', 'O‘sishni avvalgi summaga bo‘ling va 100 ga ko‘paytiring.', '900 − 750 = 150. O‘sish 150 ÷ 750 × 100 = 20%.'],
  25: ['Ikki xaridning jami qiymatidan hujjatdagi summani ayiring. Farq qancha?', 'Har qatorda soni × narxni hisoblang. Farq manfiy bo‘lishi ham mumkin.', '9 × 35 + 5 × 45 = 540. Farq 540 − 550 = −10.'],
  26: ['17 kodi ro‘yxatda nechanchi o‘rinda?', 'Birinchi koddan boshlab 1, 2, 3 deb sanang.', '17 dan oldin 98, 14 va 55 bor. Demak, 17 to‘rtinchi.'],
  27: ['Ro‘yxatdagi to‘rtinchi to‘lov qancha?', 'Tartibni o‘zgartirmay sanang.', '70, 85 va 90 dan keyin 145 keladi.'],
  28: ['Birinchi qatorda oy raqami, ikkinchisida tushum berilgan. Fevralda qancha pul tushgan?', 'Fevral ustunidagi pastki sonni oling.', 'Fevral ustunida 2 raqami ostida 125 turibdi.'],
  29: ['Har bir tarif ko‘rsatilgan chegaradan boshlab amal qiladi. Hajm 275 bo‘lsa, qaysi tarif qo‘llanadi?', '275 dan oshmaydigan eng katta chegarani toping.', '275 soni 250 va 500 orasida. 250 dan boshlab tarif 8.'],
  30: ['Uchinchi qatordagi haqiqiy natija qancha?', 'Sarlavhani sanamang. «Amal» ustuniga qarang.', '«Amal» ustunida 14, 19, 28 bor. Uchinchi qiymat 28.'],
  31: ['Bank va kassada jami qancha pul bor?', 'Ikki summani qo‘shing.', '1 280 + 340 = 1 620.'],
  32: ['70 kodli mahsulot qancha turadi? Kod topilmasa, −9 ni tanlang.', 'Kodlarni tekshiring.', 'Jadvalda 20, 30 va 40 bor. 70 yo‘q, shuning uchun javob −9.'],
  33: ['4-filialda 15-raqamli hujjat necha marta uchraydi?', 'Filial 4 va ID 15 bir qatorda bo‘lishi kerak.', 'Birinchi va oxirgi qatorda ikkala shart ham bajariladi.'],
  34: ['Sotuvlarni kattadan kichikka tersangiz, 125 nechanchi o‘rinda turadi?', '125 dan katta sonlarni sanab, 1 qo‘shing.', 'Tartib 200, 190, 180, 125, 80. Demak, 125 to‘rtinchi.'],
  35: ['Kattaligi bo‘yicha uchinchi summa qancha?', 'Summalarni kattadan kichikka tering.', '210, 180, 140, 75, 56. Uchinchi summa 140.'],
  36: ['1 — past, 2 — asosiy, 3 — yuqori narx. Jadvalda qaysi narx tanlangan?', 'Tanlov raqamiga mos ustunni toping.', '3 yuqori narxni bildiradi. U 148 ga teng.'],
  37: ['Mahsulotlar bazaviy narxdan qimmatroqqa sotildi. Jami qancha qo‘shimcha tushum olindi?', 'Bir donadagi narx farqini mahsulot soniga ko‘paytiring.', '(218 − 210) × 45 = 360.'],
  38: ['Kod nechta raqamdan iborat?', 'Boshidagi nollarni ham sanang.', 'Uchta nol va 731 dagi uchta raqam birga 6 ta.'],
  39: ['Kodning birinchi to‘rtta raqami qaysi sonni beradi?', 'Chapdan boshlab o‘qing.', 'Chiziqchagacha bo‘lgan qism 6010.'],
  40: ['Kodning oxirgi to‘rtta raqamini oddiy son qilib yozsangiz, nima chiqadi?', 'Son boshidagi nol qiymatni o‘zgartirmaydi.', '0153 son sifatida 153 ga teng.'],
  41: ['Ikki chiziqcha orasida qaysi son yozilgan?', 'Chapdan to‘rtinchi belgidan boshlab uchta raqamni o‘qing.', 'UZ va B orasidagi raqamlar 432.'],
  42: ['Ism va familiya orasida bitta bo‘sh joy qoldiring. Jami nechta belgi bo‘ladi?', 'Bo‘sh joy ham bitta belgi.', '«Ali» 3 ta, «Vali» 4 ta harf. 3 + 1 + 4 = 8.'],
  43: ['May oyidagi boshlanish kunidan yakunigacha necha kun o‘tdi?', 'Boshlanish kunini sanamang.', '29 − 7 = 22 kun.'],
  44: ['Jadvalda ko‘rsatilgan oyda necha kun bor?', '2-oy fevral. Yil kabisa yili ekanini tekshiring.', '2025 kabisa yili emas. Fevralda 28 kun bor.'],
  45: ['2026-yil yanvarida shu ikki sanani ham qo‘shib, nechta ish kuni bor? Faqat shanba va yakshanbani chiqarib tashlang.', '5-yanvar dushanba kuniga to‘g‘ri keladi.', '5–9-yanvar va 12–16-yanvar oralig‘ida 5 kundan ish kuni bor. 5 + 5 = 10.'],
  46: ['Nechta qoldiq 0 dan kichik?', 'Minus belgisi bor sonlarni sanang.', '−4, −6 va −2 manfiy. Jami 3 ta.'],
  47: ['Nechta son oy raqami bo‘la oladi?', '1 dan 12 gacha bo‘lgan sonlarni sanang. 12 ham kiradi.', '2, 6 va 12 mos keladi. 0 va 15 oy raqami bo‘la olmaydi.'],
  48: ['Necha xil to‘lov usuli bor?', 'Har bir usulni bir marta sanang.', 'Bank, Naqd, Karta va QR. Bank takrorlangan bo‘lsa ham, bir marta sanaladi.'],
  49: ['Ro‘yxatda necha xil kod bor?', 'Takrorlangan kodni qayta sanamang.', '21, 22, 24 va 25 qoladi. Jami 4 xil kod.'],
  50: ['Har bir ID bitta yozuvni bildiradi. Jami nechta yozuv bor?', 'Sarlavhani hisobga olmang.', '11 dan 17 gacha 7 ta ID bor.'],
  51: ['Matnni nuqtali vergul bo‘yicha ajratsangiz, nechta qism chiqadi?', 'Ajratuvchilar soniga 1 qo‘shing.', 'UZ, 28, A, 900 va USD alohida qismlar. Jami 5 ta.'],
  52: ['Kattaligi bo‘yicha ikkinchi summa qancha?', 'ID ustunini chetga qo‘yib, summalarni taqqoslang.', '95 dan keyingi eng katta summa 88.'],
  53: ['80 dan katta va 140 dan kichik summalarni qo‘shing. Jami qancha?', '80 va 140 ni qo‘shmang.', '95 + 125 + 135 = 355.'],
  54: ['Nechta katakda son bor? Nolni ham sanang.', 'COUNT sonlarni, jumladan nolni sanaydi. COUNTA matnni ham hisobga oladi.', '0, 12, 42 va 7 yozilgan. Jami 4 ta katak.'],
  55: ['B yozuvi ikki marta kiritilgan. Uni bir marta hisoblasak, jami qancha bo‘ladi?', 'Har bir ID uchun bitta summani oling.', 'A, B va C uchun 110 + 220 + 180 = 510.'],
  56: ['Buxoroda jami qancha savdo bo‘lgan?', 'Faqat Buxoro qatorlarini tanlang.', '125 + 245 = 370.'],
  57: ['3-oydagi summalar jami qancha?', 'Oy ustunida 3 yozilgan qatorlarni oling.', '65 + 120 + 44 = 229.'],
  58: ['Joriy oy summasidan oldingi oy summasini ayiring. Natija qancha?', 'Kamayish bo‘lsa, natija manfiy chiqadi.', '475 − 560 = −85. Summa 85 ga kamaygan.'],
  59: ['Ikki sotuvdan jami qancha yalpi foyda olindi?', 'Jami sotuvdan jami tannarxni ayiring.', 'Sotuv 800 + 450 = 1 250. Tannarx 515 + 320 = 835. Foyda 1 250 − 835 = 415.'],
  60: ['Rom sotishdan jami qancha pul tushdi?', 'Eshik sotuvini hisobga olmang.', '115 + 125 = 240.'],
  61: ['Eng katta va eng kichik filial natijasi orasidagi farq qancha?', 'Eng katta summadan eng kichigini ayiring.', 'C filialida 390, B filialida 180. Farq 390 − 180 = 210.'],
  62: ['Oxirgi tushumni ham qo‘shsangiz, jami qancha bo‘ladi?', 'Barcha tushumlarni qo‘shing.', '120 + 135 + 200 + 60 = 515.'],
  63: ['30 kundan ko‘proq kechikkan qarzlar jami qancha?', 'Aynan 30 kun kechikkan qarzni qo‘shmang.', '31 va 60 kunlik qarzlar mos keladi. 180 + 90 = 270.'],
  64: ['Ikki davrda kirimdan chiqimni ayirsangiz, qancha qoladi?', 'Kirimlarni va chiqimlarni alohida jamlang.', '(780 + 210) − (540 + 320) = 990 − 860 = 130.'],
  65: ['Jami savdoning necha foizi A filialiga tegishli?', 'A filialining savdosini jami savdoga bo‘lib, 100 ga ko‘paytiring.', '180 + 220 + 100 = 500. A ulushi 180 ÷ 500 × 100 = 36%.'],
  66: ['Xodim kasallik va ta’til kunlaridan tashqari necha kun ishlagan?', 'Rejadagi kunlardan ikkala muddatni ayiring.', '24 − 2 − 4 = 18 kun.'],
  67: ['Xodim ishlagan kunlari uchun qancha haq oladi?', 'Oylikni rejadagi ish kunlariga bo‘ling. Bir kunlik haqni ishlagan kunlariga ko‘paytiring.', '5 500 000 ÷ 22 = 250 000 so‘m. 250 000 × 18 = 4 500 000 so‘m.'],
  68: ['Xodimga qancha mukofot beriladi?', 'Asosiy summaning jadvalda ko‘rsatilgan foizini oling.', '4 600 000 × 12 ÷ 100 = 552 000.'],
  69: ['Ushlanma va oldindan berilgan pulni ayirgandan so‘ng xodimga qancha to‘lash kerak?', 'Bo‘nak — xodim oldin olgan pul.', '5 200 000 − 610 000 − 1 250 000 = 3 340 000.'],
  70: ['Bank orqali to‘langan pulni ayirsak, yana jami qancha to‘lash kerak?', 'Har qatorda hisoblangan puldan bank to‘lovini ayiring.', 'Birinchi qatorda 100, ikkinchisida 0, uchinchisida 60 qoladi. 100 + 0 + 60 = 160.'],
  71: ['Uch marta mahsulot keldi. Endi omborda jami nechta mahsulot bor?', 'Dastlabki zaxiraga barcha kirimlarni qo‘shing.', '35 + 24 + 18 + 55 = 132.'],
  72: ['Sotuv va qaytarishdan keyin omborda nechta mahsulot qoldi?', 'Sotilganini ayiring, qaytganini qo‘shing.', '140 − 63 + 8 = 85.'],
  73: ['Yetkazish xarajati yuk vazniga qarab bo‘linadi. Ko‘rsatilgan yuk uchun qancha to‘lash kerak?', 'Jami xarajatni umumiy vaznga bo‘ling. Natijani shu yuk vazniga ko‘paytiring.', '960 ÷ 120 = 8. Shu yuk uchun 8 × 35 = 280.'],
  74: ['Yetkazish haqini ham hisoblasak, bir dona mahsulot qanchaga tushadi?', 'Xarid va yetkazish xarajatlarini qo‘shib, dona soniga bo‘ling.', '(18 400 + 800) ÷ 160 = 120.'],
  75: ['Sanab chiqilganda daftardagidan nechta mahsulot kam chiqdi? Kamomad bo‘lmasa, 0 ni tanlang.', 'Daftardagi miqdordan sanalganini ayiring.', '185 − 172 = 13 dona yetishmaydi.'],
  76: ['Ikkala mijozning jami qarzi qancha qoldi?', 'Har bir mijozning avvalgi qarziga yangi savdoni qo‘shing va to‘lovni ayiring.', '320 + 110 − 200 = 230. Ikkinchi mijozda 480 + 75 − 350 = 205. Jami 230 + 205 = 435.'],
  77: ['Yetkazib beruvchiga yana qancha to‘lash kerak?', 'Avvalgi qarzga xaridni qo‘shing va to‘lovni ayiring.', '1 350 + 440 − 990 = 800.'],
  78: ['Ikki marta pul sarflandi. Bo‘nakdan qancha qoldi?', 'Bo‘nakdan ikkala xarajatni ayiring.', '3 500 − 1 200 − 970 = 1 330.'],
  79: ['Uchta to‘lovdan keyin hujjat bo‘yicha qancha qarz qoldi?', 'Hujjat summasidan barcha to‘lovlarni ayiring.', '5 200 − 750 − 1 150 − 1 800 = 1 500.'],
  80: ['Jami debetdan jami kreditni ayirsangiz, qancha chiqadi?', 'Har bir ustunni alohida qo‘shing.', 'Debet 640, kredit 630. Farq 640 − 630 = 10.'],
  81: ['Davr oxirida debet qoldig‘i qancha?', 'Avvalgi qoldiqqa debetni qo‘shing, kreditni ayiring.', '800 + 450 − 220 = 1 030.'],
  82: ['Davr oxirida kredit qoldig‘i qancha?', 'Avvalgi qoldiqqa kreditni qo‘shing, debetni ayiring.', '960 + 310 − 215 = 1 055.'],
  83: ['Qisqa va uzoq muddatli qarzlarni ayirsak, korxonaning o‘z kapitali qancha?', 'Aktivlardan ikkala qarzni ayiring.', '17 000 − 3 200 − 4 800 = 9 000.'],
  84: ['Sotuvdan tannarx va davr xarajatlarini ayirsak, qancha foyda qoladi?', 'Ikkala xarajatni ham hisobga oling.', '15 800 − 9 150 − 2 400 = 4 250.'],
  85: ['Ikki davr oxirida qancha pul qoldi?', 'Avvalgi pulga kirimlarni qo‘shing, chiqimlarni ayiring.', '1 800 + 640 + 750 − 530 − 90 = 2 570.'],
  86: ['«Satr» so‘zi necha marta yozilgan?', 'Sarlavha va jami qatorini sanamang.', 'Sarlavha va jami orasida 4 ta «Satr» bor.'],
  87: ['Faqat «Satr» deb belgilangan summalarni qo‘shing. Jami qancha?', '«Jami» qatorini qayta qo‘shmang.', '305 + 415 = 720.'],
  88: ['Kodni 000000 shaklida ko‘rsatish uchun boshiga nollar qo‘shiladi. Natijada nechta raqam ko‘rinadi?', 'Har bir nol bitta o‘rinni bildiradi.', '129 kodi 000129 bo‘ladi. Uchta nol va uchta raqam birga 6 ta.'],
  89: ['Jami debet bilan jami kredit farqi qancha? Debetdan kreditni ayiring.', 'Ustunlar yig‘indisini toping.', '210 + 120 + 80 = 410. Kredit 35 + 0 + 125 = 160. Farq 410 − 160 = 250.'],
  90: ['Ro‘yxatda necha xil STIR bor?', 'Bir xil raqamni faqat bir marta sanang.', '101, 114 va 120. Jami 3 xil STIR.'],
  91: ['Bankdagi jami summadan 1C dagi jami summani ayiring. Farq qancha?', '«Hisob» ustunida 1C dagi summalar berilgan.', '1 130 − 1 070 = 60. Faqat ikkinchi qatorda farq bor.'],
  92: ['Kassaga tushgan puldan sarflanganini ayirsak, qancha qoladi?', 'Kirimlar va chiqimlarni alohida qo‘shing.', '850 − 520 = 330.'],
  93: ['Kurs o‘zgargach, dollarlarning so‘mdagi qiymati qanchaga o‘zgardi? Kamayishni minus bilan belgilang.', 'Yangi kursdan avvalgisini ayiring. Farqni dollar miqdoriga ko‘paytiring.', '12 620 − 12 700 = −80. Jami farq 75 × (−80) = −6 000 so‘m.'],
  94: ['A yozuvi adashib ikki marta kiritilgan. Bitta nusxani olib tashlasak, jami qancha qoladi?', 'A summasini faqat bir marta qo‘shing.', '95 + 120 + 180 = 395.'],
  95: ['Yakuniy summadan boshlang‘ich summani ayiring. Natija qancha?', 'Ochilish — davr boshidagi summa.', '930 − 955 = −25. Summa 25 ga kamaygan.'],
  96: ['«ID» so‘zini sarlavha qilib olsak, nechta ma’lumot qatori qoladi?', 'Faqat raqamli yozuvlarni sanang.', '11, 12, 13, 14 va 15 qoladi. Jami 5 ta.'],
  97: ['Ikkala yozuvni songa aylantirib qo‘shing. Jami qancha?', 'Boshidagi nollarni olib tashlang.', '028 va 014 son sifatida 28 va 14 bo‘ladi. 28 + 14 = 42.'],
  98: ['CSV satrini nuqtali vergullar bo‘yicha ajratsak, nechta qism chiqadi?', 'Nuqtali vergullar soniga 1 qo‘shing.', '5 ta ajratuvchi matnni 6 qismga bo‘ladi.'],
  99: ['Ikki to‘lov jami necha so‘m bo‘ladi? 100 tiyin 1 so‘mga teng.', 'Avval tiyinlarni qo‘shing, keyin 100 ga bo‘ling.', '(2 150 + 760) ÷ 100 = 29,1 so‘m.'],
  100: ['Ikki chetdagi bo‘sh joylarni olib tashlasak, A kodi necha marta uchraydi?', 'A oldidagi yoki undan keyingi bo‘sh joyga e’tibor bermang.', 'Birinchi, ikkinchi va to‘rtinchi yozuv A bo‘ladi. Jami 3 ta.'],
  101: ['Kodni chiziqchalar bo‘yicha ajratsak, nechta qism chiqadi?', 'Chiziqchalar soniga 1 qo‘shing.', 'BUX, 03, 5110 va UZS. Jami 4 ta qism.'],
  102: ['Uch oylik fayllarni birlashtirsak, jami nechta qator bo‘ladi?', 'Faqat «Qator» ustunini qo‘shing.', '24 + 28 + 19 = 71.'],
  103: ['Nechta harf ikkala ro‘yxatda ham bor?', 'Chapdagi har bir harfni o‘ng ro‘yxatdan izlang. Tartib muhim emas.', 'B, C va D ikkala ro‘yxatda ham bor. Jami 3 ta.'],
  104: ['Bank ro‘yxatidagi nechta kod hisob ro‘yxatida yo‘q?', 'Bankdagi har bir kodni butun ikkinchi ro‘yxatdan izlang.', 'B va C ikkala ro‘yxatda bor. Faqat bankda A, D va E qoladi.'],
  105: ['Chapdagi har bir harfni o‘ngdagi barcha bir xil harflar bilan juftlang. Nechta juftlik chiqadi?', 'O‘ngda takrorlangan har bir harf alohida juftlik beradi.', 'A uchun 3 ta, B va C uchun bittadan juftlik bor. 3 + 1 + 1 = 5.'],
  106: ['B filialidagi qiymatlar jami qancha?', 'Faqat B yozilgan qatorlarni tanlang.', '55 + 30 + 45 = 130.'],
  107: ['Uch turdagi mahsulotning umumiy qiymati qancha?', 'Har bir qatorda narxni dona soniga ko‘paytiring. Natijalarni qo‘shing.', '45 × 8 + 25 × 6 + 34 × 5 = 360 + 150 + 170 = 680.'],
  108: ['Faqat xlsx fayllarida jami nechta satr bor?', 'csv faylidagi satrlarni qo‘shmang.', '15 + 19 + 20 = 54.'],
  109: ['Yangi qatorlar qo‘shildi, keyin xato qatorlar o‘chirildi. Nechta qator qoldi?', 'Avval yangilarini qo‘shing, so‘ng xatolarni ayiring.', '57 + 16 − 3 = 70.'],
  110: ['Har bir qatorda bank summasidan hisob summasini ayiring. Farqlar jami qancha?', 'Har bir ID uchun farqni alohida toping.', 'A uchun 0, B uchun 30, C uchun 30. Jami 0 + 30 + 30 = 60.'],
  111: ['Necha xil mijoz xarid qilgan?', 'Har bir harf bitta mijozni bildiradi. Takrorlarni sanamang.', 'A, B, C va D xarid qilgan. Jami 4 mijoz.'],
  112: ['Barcha buyurtmalarda jami nechta yozuv bor? Takrorlarini ham sanang.', 'Har bir ID yozilgan joy bitta yozuv.', 'X ikki marta, Y bir marta, Z uch marta yozilgan. 2 + 1 + 3 = 6.'],
  113: ['Har bir ID bitta mijozga tegishli. Ro‘yxatda nechta turli mijoz bor?', 'Bir xil ID larni bir marta sanang.', 'M, N, P, Q va R. Jami 5 mijoz.'],
  114: ['Barcha savdolardan jami qancha pul tushgan?', 'Summalarni qo‘shing.', '160 + 95 + 200 + 60 = 515.'],
  115: ['Sotilgan mahsulotlar jami qancha turadi?', 'Har bir mahsulot narxini uning soniga ko‘paytirib, natijalarni qo‘shing.', '4 × 35 + 9 × 23 + 12 × 17 = 140 + 207 + 204 = 551.'],
  116: ['Jami tushumning necha foizi foyda?', 'Jami foydani jami tushumga bo‘lib, 100 ga ko‘paytiring.', 'Foyda 70 + 110 = 180. Tushum 200 + 400 = 600. Ulush 180 ÷ 600 × 100 = 30%.'],
  117: ['Samarqandda jami qancha savdo bo‘lgan?', 'Faqat Samarqand yozilgan qatorlarni tanlang.', '120 + 75 = 195.'],
  118: ['Barcha hududlarda jami qancha savdo bo‘lgan?', 'Uchala hududni ham hisobga oling.', '45 + 85 + 105 = 235.'],
  119: ['12 kodli mahsulotdan 6 dona sotildi. Jami qancha pul tushdi?', 'Avval 12 kodining narxini toping.', 'Bir dona 85 turadi. 85 × 6 = 510.'],
  120: ['Yanvardan aprel oxirigacha jami qancha pul tushgan?', '1-, 2-, 3- va 4-oylarni oling.', '110 + 115 + 140 + 150 = 515. May oyi kirmaydi.'],
  121: ['Ikki varaq birlashtirilib, ortiqcha nusxalar olib tashlandi. Nechta qator qoldi?', 'Ikkala varaq qatorlarini qo‘shing, takrorlarni ayiring.', '32 + 24 − 4 = 52.'],
  122: ['Uch buyurtmada jami nechta mahsulot qatori bor?', '«Pozitsiya» har bir buyurtmadagi qatorlar sonini bildiradi.', '4 + 3 + 7 = 14.'],
  123: ['Har bir mahsulot kodi uchun bittadan qator qoldirsangiz, nechta qator bo‘ladi?', 'Bir xil kodlarni bir marta sanang.', '11, 12, 13, 14 va 15 qoladi. Jami 5 ta.'],
  124: ['K mijoz necha marta xarid qilgan?', 'Har bir K bitta xaridni bildiradi.', 'K birinchi, uchinchi va beshinchi o‘rinda kelgan. Jami 3 marta.'],
  125: ['Reja necha foizga bajarilgan?', 'Haqiqiy natijani rejaga bo‘lib, 100 ga ko‘paytiring.', '800 ÷ 640 × 100 = 125%.'],
  126: ['Savdo qaysi oyda eng yuqori bo‘lgan? Oylar 1 dan boshlab tartib bilan berilgan.', 'Eng katta summaning tartib raqamini toping.', 'Eng katta summa 190. U to‘rtinchi o‘rinda.'],
  127: ['Eng ko‘p savdo qilgan ikki filialning jami savdosi qancha?', 'Ikki eng katta summani qo‘shing.', 'B va D filiallari yetakchi. 270 + 220 = 490.'],
  128: ['B va D hududlarining summalari jami qancha?', 'A va C ni hisobga olmang.', 'B da 140, D da 160. Jami 140 + 160 = 300.'],
  129: ['2-oyda barcha hududlar bo‘yicha jami savdo qancha?', 'Oy ustunida 2 yozilgan qatorlarni tanlang.', '90 + 130 = 220.'],
  130: ['Birinchi chorakda jami qancha savdo bo‘lgan?', 'Birinchi chorak yilning dastlabki uch oyini qamrab oladi.', '140 + 150 + 185 = 475.'],
  131: ['Uchta eng katta savdo summasini qo‘shing. Jami qancha?', 'Summalarni kattadan kichikka terib, birinchi uchtasini oling.', '215 + 190 + 175 = 580.'],
  132: ['Ikki savdodan jami qancha foyda olindi?', 'Tushumdan tannarxni ayiring.', '(750 − 410) + (460 − 270) = 340 + 190 = 530.'],
  133: ['Foyda tannarxning necha foiziga teng?', 'Avval tushumdan tannarxni ayiring. Foydani tannarxga bo‘lib, 100 ga ko‘paytiring.', '840 − 600 = 240. Natija 240 ÷ 600 × 100 = 40%.'],
  134: ['Hisobotda barcha hududlar hisobga olinsa, jami tushum qancha?', 'A, B va C ni birga oling.', '320 + 150 + 225 = 695.'],
  135: ['Hisobot panelida manbaga qaraganda jami qancha pul kam ko‘rsatilgan?', 'Har bir qatorda manba summasidan panel summasini ayiring.', 'Farqlar 5, 15 va 0. Jami 5 + 15 + 0 = 20.'],
  136: ['A2 katagidagi sonni B2 ga ko‘chirsangiz, B2 da nima ko‘rinadi?', '«Manba» A2 dagi sonni bildiradi.', 'Son o‘zgarmaydi. A2 dagi 42 B2 ga ham yoziladi.'],
  137: ['Berilgan sonning kvadrati qancha?', 'Sonni o‘ziga ko‘paytiring.', '13 × 13 = 169.'],
  138: ['D ustunidan ikki ustun o‘ngga o‘tsangiz, nechanchi ustunga kelasiz?', 'A birinchi, D to‘rtinchi ustun.', 'D dan keyin E va F keladi. F ustunining raqami 4 + 2 = 6.'],
  139: ['Avvalgi miqdorga qo‘shimcha miqdorni qo‘shing. Natija qancha?', 'Ikki sonni jamlang.', '120 + 35 = 155.'],
  140: ['Qarz limitdan qancha oshgan? Oshmagan bo‘lsa, 0 ni tanlang.', 'Qarzdan limitni ayiring.', '870 − 630 = 240.'],
  141: ['4 dan 9 gacha bo‘lgan butun sonlarni qo‘shing. 4 va 9 ham kiradi. Jami qancha?', 'Har bir sonni bir martadan oling.', '4 + 5 + 6 + 7 + 8 + 9 = 39.'],
  142: ['Birinchi qatorda sarlavha bor. Oxirgi ID nechanchi qatorda joylashgan?', 'ID lar soniga sarlavha uchun 1 qo‘shing.', '6 ta ID va 1 ta sarlavha bor. Oxirgi ID 7-qatorda.'],
  143: ['To‘lovlarning jami qancha?', 'Barcha to‘lovlarni qo‘shing.', '55 + 70 + 80 + 95 = 300.'],
  144: ['Ko‘rsatilgan qatordan pastga siljisangiz, nechanchi qatorga kelasiz?', 'Pastga siljiganda qator raqami oshadi.', '12 + 5 = 17.'],
  145: ['Uchta varaqda jami nechta ma’lumot satri bor?', '«Satr» ustunidagi sonlarni qo‘shing.', '8 + 12 + 14 = 34.'],
  146: ['SELECT id FROM savdo so‘rovi barcha ID larni chiqaradi. Natijada nechta qator bo‘ladi?', 'Takrorlangan ID lar ham alohida chiqadi.', '1, 2, 2, 4 va 5 chiqadi. Jami 5 qator.'],
  147: ['Nechta savdo summasi 150 dan katta?', '150 ning o‘zini sanamang.', '180, 240 va 190 mos keladi. Jami 3 ta.'],
  148: ['Eng katta savdo summasi qancha?', 'SQL dagi MAX eng katta sonni tanlaydi.', '290 qolgan uchala summadan ham katta.'],
  149: ['Barcha savdolarning umumiy summasi qancha?', 'SQL dagi SUM qiymatlarni qo‘shadi.', '170 + 150 + 210 + 345 = 875.'],
  150: ['Ro‘yxatda nechta turli ID bor?', 'DISTINCT takrorlangan ID ni bir marta oladi.', 'X, Y, K va T. Jami 4 xil ID.'],
  151: ['Har bir hudud uchun bitta qator chiqarsak, jami nechta qator bo‘ladi?', 'Bir xil hududlarni bitta guruhga yig‘ing.', 'A, D, C va B uchun bittadan qator chiqadi. Jami 4 ta.'],
  152: ['Nechta hududda jami savdo 120 dan oshgan?', 'Avval har bir hudud summalarini alohida qo‘shing.', 'A da 155, B da 85, C da 135. Faqat A va C da 120 dan ko‘p.'],
  153: ['Nechta savdoda ko‘rsatilgan kod mijozlar ro‘yxatida bor? Har bir savdoni alohida sanang.', 'Har bir savdo kodini butun mijozlar ro‘yxatidan izlang.', '10, 12, 12 va 15 mos. 13 uchun mijoz yo‘q. Jami 4 ta savdo.'],
  154: ['LEFT JOIN orqali savdolarni mijozlarga ID bo‘yicha bog‘laymiz. Natijada nechta qator bo‘ladi?', 'Mos mijoz topilmasa ham savdo qatori saqlanadi. Mijozlar ro‘yxatida har bir ID bir martadan berilgan.', '1 va 5 ga mijoz topiladi. Qolgan 4 savdo ham saqlanadi. 2 + 4 = 6.'],
  155: ['Nechta qatorda qarz 0 dan katta?', 'Nol va manfiy sonlarni sanamang.', '35, 60 va 110 musbat. Jami 3 ta.'],
  156: ['Ikki turdagi mahsulotni sotishdan jami qancha pul tushdi?', 'Har bir mahsulot uchun dona sonini narxga ko‘paytiring. Natijalarni qo‘shing.', '210 × 48 + 150 × 65 = 10 080 + 9 750 = 19 830.'],
  157: ['Barcha mahsulotlar uchun jami o‘zgaruvchan xarajat qancha?', 'Bir dona xarajatini mahsulot soniga ko‘paytiring.', '34 × 420 = 14 280.'],
  158: ['Bir dona mahsulot narxidan material va ish haqini ayirsak, qancha qoladi?', 'Narxdan ikkala xarajatni ham ayiring.', '115 − 43 − 22 = 50.'],
  159: ['Har bir sotuv doimiy xarajatning bir qismini qoplaydi. Xarajatni to‘liq qoplash uchun kamida nechta mahsulot sotish kerak?', 'Doimiy xarajatni bir dona hissasiga bo‘ling. Kasr chiqsa, yuqoriga yaxlitlang.', '169 × 33 = 5 577, bu yetmaydi. 170 × 33 = 5 610, bu xarajatni qoplaydi.'],
  160: ['Sotilgan mahsulotlar soni belgilangan chegaradan qancha ko‘p?', 'Sotuvdan chegarani ayiring.', '710 − 485 = 225.'],
  161: ['Uskunaning qiymati har yili teng kamayadi. Bir yillik amortizatsiya qancha?', 'Narxdan qoldiq qiymatni ayiring. Natijani yillar soniga bo‘ling.', '(28 000 − 4 000) ÷ 6 = 4 000.'],
  162: ['Pul, zaxira va mijozlar qarzidan joriy majburiyatlarni ayirsak, qancha sof aylanma kapital qoladi?', 'Dastlabki uchta summani qo‘shing va oxirgisini ayiring.', '1 350 + 2 650 + 950 − 3 200 = 1 750.'],
  163: ['Bir yildan keyin olinadigan pulning bugungi qiymati qancha?', 'Kelajakdagi summani (1 + foiz ÷ 100) ga bo‘ling.', '15% uchun koeffitsiyent 1 + 0,15 = 1,15. Bugungi qiymat 2 300 ÷ 1,15 = 2 000.'],
  164: ['Bugun pul sarflaysiz, bir yildan keyin tushum olasiz. Loyihaning sof joriy qiymati (NPV) qancha?', 'Tushumni (1 + foiz ÷ 100) ga bo‘ling. Keyin bugungi xarajatni ayiring.', '2 160 ÷ 1,08 = 2 000. Sof qiymat 2 000 − 1 500 = 500.'],
  165: ['Sotilgan dona soni o‘zgarmadi. Yangi narxda tushum qanchaga o‘zgardi? Kamayishni minus bilan belgilang.', 'Yangi narxdan eski narxni ayiring. Farqni dona soniga ko‘paytiring.', '(75 − 80) × 260 = −1 300.'],
  166: ['Ushlanmalardan keyin uch xodimga jami qancha to‘lanadi?', 'Jami hisoblangan puldan jami ushlanmani ayiring.', '8 350 − 860 = 7 490.'],
  167: ['Kirim va chiqimdan so‘ng uch omborda jami nechta mahsulot qoldi?', 'Boshlang‘ich zaxiralarga kirimlarni qo‘shing va chiqimlarni ayiring.', 'Avval 90 dona bor edi. 57 dona keldi, 32 dona chiqdi. 90 + 57 − 32 = 115.'],
  168: ['60 kundan ko‘proq kechikkan qarzlar jami qancha?', 'Aynan 60 kunlik qarzni qo‘shmang.', '81 va 100 kunlik qarzlar mos keladi. 190 + 230 = 420.'],
  169: ['Uchta talabni qoplash uchun qancha pul yetishmaydi? Pul yetsa, 0 ni tanlang.', 'Barcha talablarni qo‘shib, budjetni ayiring.', '210 + 175 + 330 = 715. 715 − 580 = 135 yetishmaydi.'],
  170: ['Jami hisob summasidan bankdagi jami pulni ayiring. Farq qancha?', 'Har bir qatorda hisob va bankni solishtiring.', 'Dastlabki ikki qator teng. Oxirgi qatorda 125 − 0 = 125.'],
  171: ['Jami debetdan jami kreditni ayiring. Farq qancha?', 'Kredit ko‘proq bo‘lsa, farq manfiy chiqadi.', '6 500 − 6 540 = −40.'],
  172: ['Asosiy vositalar, zaxira va bankdagi pulning umumiy qiymati qancha?', 'Uchala qiymatni qo‘shing.', '850 + 440 + 315 = 1 605.'],
  173: ['Ikki oylik savdodan tannarx va xarajatlarni ayirsak, qancha foyda qoladi?', 'Har bir ustunni alohida jamlang.', '4 200 − 2 220 − 680 = 1 300.'],
  174: ['Uchta faoliyat bo‘yicha pul jami qanchaga o‘zgardi?', 'Summalarni o‘z ishorasi bilan qo‘shing. Minus pul chiqimini bildiradi.', '780 − 560 + 105 = 325.'],
  175: ['Berilgan summaning jadvalda ko‘rsatilgan foizi qancha?', 'Summani foizga ko‘paytirib, 100 ga bo‘ling.', '12 500 × 7 ÷ 100 = 875.'],
  176: ['Tannarxga ustama qo‘shilgach, sotuv narxi qancha bo‘ladi?', 'Avval ustama summasini toping. Uni tannarxga qo‘shing.', '280 ning 15 foizi 42. Sotuv narxi 280 + 42 = 322.'],
  177: ['Sof qiymat tannarxdan qancha past? Past bo‘lmasa, 0 ni tanlang.', 'Tannarxdan sof qiymatni ayiring.', '1 260 − 1 120 = 140.'],
  178: ['Ikkala hudud birgalikda rejani necha foizga bajargan?', 'Jami haqiqiy natijani jami rejaga bo‘lib, 100 ga ko‘paytiring.', 'Haqiqiy natija 1 650, reja 1 500. Bajarilish 1 650 ÷ 1 500 × 100 = 110%.'],
  179: ['Haqiqiy xarajat rejadan necha foizga ko‘p?', 'Ortiqcha xarajatni rejaga bo‘ling va 100 ga ko‘paytiring.', '1 450 − 1 250 = 200. Ortiqcha xarajat 200 ÷ 1 250 × 100 = 16%.'],
  180: ['Ikki oydan keyin qancha pul qoldi?', 'Dastlabki pulga ikkala kirimni qo‘shing va ikkala chiqimni ayiring.', '1 800 + 3 800 + 4 200 − 2 950 − 3 140 = 3 710.'],
}

const labels = {
  1: ['Dollar', 'Kurs (so‘m)'],
  2: ['Hisob raqami', 'Kirim', 'Oy'],
  8: ['Qarz', 'Kechikish (kun)'],
  9: ['Jami pul', 'Bo‘limlar soni'],
  10: ['Hujjat summasi', 'Yozuv summasi'],
  16: ['Xarid', 'Chegirma (%)'],
  18: ['Reja', 'Haqiqiy natija'],
  23: ['Summa', 'Belgi'],
  25: ['Soni', 'Narx', 'Hujjat summasi'],
  29: ['Quyi chegara', 'Tarif'],
  37: ['Bazaviy narx', 'Sotuv narxi', 'Dona'],
  58: ['Oldingi oy', 'Joriy oy'],
  67: ['Oylik (so‘m)', 'Reja (kun)', 'Ishladi (kun)'],
  68: ['Asosiy summa', 'Mukofot (%)'],
  69: ['Hisoblangan', 'Ushlanma', 'Bo‘nak'],
  70: ['Hisoblangan', 'Bank to‘lovi'],
  73: ['Jami xarajat', 'Shu yuk vazni', 'Umumiy vazn'],
  76: ['Avvalgi qarz', 'Yangi savdo', 'To‘lov'],
  78: ['Bo‘nak', '1-xarajat', '2-xarajat'],
  83: ['Aktivlar', 'Qisqa muddatli qarz', 'Uzoq muddatli qarz'],
  84: ['Sotuv', 'Tannarx', 'Davr xarajati'],
  93: ['Dollar', 'Eski kurs', 'Yangi kurs'],
  121: ['1-varaq', '2-varaq', 'Ortiqcha nusxa'],
  125: ['Reja', 'Haqiqiy natija'],
  153: ['Savdodagi kod', 'Mijoz kodi'],
  154: ['Savdodagi kod', 'Mijoz kodi'],
  157: ['Bir dona xarajati', 'Dona'],
  159: ['Doimiy xarajat', 'Bir dona hissasi'],
  162: ['Pul', 'Zaxira', 'Mijozlar qarzi', 'Majburiyatlar'],
  163: ['Bir yildan keyin', 'Yillik stavka (%)'],
  164: ['Bugungi xarajat', 'Tushum', 'Yillik stavka (%)'],
  169: ['Talab', 'Budjet'],
  175: ['Summa', 'Foiz (%)'],
  176: ['Tannarx', 'Ustama (%)'],
  178: ['Reja', 'Haqiqiy natija'],
}
const percent = new Set([24, 65, 116, 125, 133, 178, 179])
export function practiceQuestion(lesson) {
  const z = lab(lesson)
  if (z.questionOnly) return lesson
  const builtIn = !lesson.lab && practice[lesson.id]
  const [q, hint, solution] = builtIn || [z.ask, null, z.work]
  const cols = (builtIn && labels[lesson.id]) || z.cols
  const last = Math.max(...Object.keys(z.grid).map(k => Number(k.slice(1))))
  const rows = Array.from({ length: last - 1 }, (_, r) =>
    cols.map((_, c) => z.grid['ABCD'[c] + (r + 2)]))
  return {
    ...lesson, q, hint, solution, cols, rows, n: z.n,
    formula: '=' + rus(z.fx),
    flags: Boolean(builtIn && lesson.id === 23),
    unit: builtIn && percent.has(lesson.id) ? '%' : '',
  }
}

// Only the ten built-in practice quizzes use these distractors. The final
// exam and author-supplied questions may share IDs but use different data.
function practiceDistractors({ id, rows, lab: custom }) {
  if (custom || !rows) return null
  switch (id) {
    case 1:
      // Two other rates from the lesson workbook and a rounded rate.
      return [12400, 12500, 13000].map(rate => rows[0][0] * rate)
    case 2: {
      // Stop after the first match, or apply only one of the two criteria.
      const total = matches => rows.filter(matches).reduce((sum, row) => sum + row[1], 0)
      return [rows[0][1], total(row => row[2] === 2), total(row => row[0] === 5110)]
    }
    case 3:
      // Count duplicate copies, all documents numbered 12, or every row.
      return [rows.filter(([id, firm]) => id === 12 && firm === 'Atlas').length - 1,
        rows.filter(([id]) => id === 12).length, rows.length]
    case 4:
      return rows.filter(([code]) => code !== 25).map(([, price]) => price)
    case 5: {
      // Pair the right quantities with two prices interchanged.
      const [a, b, c] = rows
      const total = (x, y, z) => a[0] * x[1] + b[0] * y[1] + c[0] * z[1]
      return [total(b, a, c), total(a, c, b), total(c, b, a)]
    }
    case 6: return [65, 155, 37]
    case 7: return [0, 5, 750]
    case 8: return [0, 5, 1]
    case 9: return [416, 416.67, 420]
    case 10: return [-90, 890, 2310]
    default:
      return null
  }
}

export function quizOptions(item, final = false) {
  const wrong = item.wrong || (!final && practiceDistractors(item))
  const n = item.n
  if (!wrong) {
    return [n, +(n + 2).toFixed(6), +(n > 1 ? n - 1 : n + 5).toFixed(6), +(n + 10).toFixed(6)]
      .sort(() => Math.random() - 0.5)
  }
  const choices = [n, ...wrong]
  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[choices[i], choices[j]] = [choices[j], choices[i]]
  }
  return choices
}
