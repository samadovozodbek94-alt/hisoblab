export const modules=[]
export const lessons=[]
const raw=`#Excel asoslari
Katak havolalari|8 USD ni 12 500 so‘mdan hisoblang. Kurs B2 da, dollar B5 da.|=B5*$B$2|100000|B5 har qatorga mos siljiydi. F4 yordamida $B$2 ni mahkamlang. $A16 ustunni, B$15 qatorni saqlaydi.
Schyot aylanmasi|A ustunida 5110, 5010, 5110. B da 40, 80, 60. 5110 kirimini toping.|=СУММЕСЛИМН(B2:B4;A2:A4;5110)|100|Avval yig‘iladigan oraliqni, so‘ng shart ustuni va schyot raqamini kiriting. Davr uchun sana mezonlarini juft qo‘shing.
Takroriy hujjatlar|A2:A5 ichida 15, 16, 15, 17 bor. Birinchi raqam necha marta uchraydi?|=СЧЁТЕСЛИ($A$2:$A$5;A2)|2|Oraliqni mahkamlang. Turli yetkazib beruvchilar bir raqamni ishlatsa, СЧЁТЕСЛИМН bilan STIRni ham tekshiring.
Narxni topish|A2:B3 jadvalida 11 → 400, 12 → 570. Kod 12 narxini toping.|=ВПР(12;A2:B3;2;0)|570|Kalit birinchi ustunda turadi. 2 narx ustunining tartibi, 0 faqat aniq moslikni qabul qiladi.
Xarid reyestri|8 dona 250 dan va 5 dona 300 dan olindi. Jami xaridni toping.|=8*250+5*300|3500|Har satrda miqdorni narxga ko‘paytiring, so‘ng summalarni qo‘shing.
Ikki tomonlama qidiruv|A2:A4 da 11,12,13 va B2:B4 da 90,60,40. 12 kodiga tegishli summa qancha?|=ИНДЕКС(B2:B4;ПОИСКПОЗ(12;A2:A4;0))|60|ПОИСКПОЗ kalitning nisbiy o‘rnini topadi. ИНДЕКС shu o‘rindagi qiymatni qaytaradi.
Xatoni boshqarish|120 ni 0 ga bo‘lishda shartli zaxira qiymati −1. Natija qanday?|=ЕСЛИОШИБКА(120/0;-1)|-1|Zaxira qiymatini haqiqiy hisobotda alohida belgilang. Nol bilan almashtirish yetishmagan narxni yashirishi mumkin.
Muddati o‘tgan qarz|Qarz 800, kechikish 4 kun. Ikkalasi musbat bo‘lsa 1, aks holda 0 chiqaring.|=ЕСЛИ(И(800>0;4>0);1;0)|1|И barcha shartlar bajarilishini tekshiradi. ИЛИ uchun bittasi bajarilishi yetadi.
Yaxlitlash|1000 so‘mni 3 ga bo‘lib, butun so‘mga yaxlitlang.|=ОКРУГЛ(1000/3;0)|333|Ikkinchi argument kasr xonalari soni. Formatni o‘zgartirish qiymatni o‘zgartirmaydi.
Nazorat farqi|Hujjatda 1250, reyestrda 500 va 730. Hujjatdan yig‘indini ayiring.|=1250-СУММ(500;730)|20|Farqning ishorasi qaysi tomon katta ekanini ko‘rsatadi. Har satrni birlamchi hujjatga solishtiring.
#Matematik va mantiqiy funksiyalar
Bir shartli yig‘indi|A2:A4 da A,B,A va B2:B4 da 3,4,9. A guruhi jami qancha?|=СУММЕСЛИ(A2:A4;"A";B2:B4)|12|Shart oraliqlari bir xil qatordan boshlansin.
Mezonga mos son|2, 6, 7, 1 sonlarini A2:A5 ga yozing. 5 dan kattalar nechta?|=СЧЁТЕСЛИ(A2:A5;">5")|2|Taqqoslash belgisini qo‘shtirnoq ichiga oling.
Shartli o‘rtacha|A2:A4 da 0,20,60. Faqat musbat summalar o‘rtachasi qancha?|=СРЗНАЧЕСЛИ(A2:A4;">0")|40|Nol hisobdan chiqarilganda maxraj 2 bo‘ladi.
Eng katta to‘lov|120,210,50 orasidan maksimumni toping.|=МАКС(120;210;50)|210|Son matn sifatida yozilgan bo‘lsa, oraliqda e’tibordan chetda qolishi mumkin.
To‘lov limiti|Qarz 700, limit 500. Ruxsat etilgan to‘lovni toping.|=МИН(700;500)|500|Ikkita cheklovdan kichigini tanlang.
Chegirma|Buyurtma 1200. Kamida 1000 bo‘lsa 5 foiz chegirma. Chegirma qancha?|=ЕСЛИ(1200>=1000;1200*5%;0)|60|Chegarani 999 va 1000 bilan ham tekshiring.
Muqobil shart|Naqd belgi 0, karta 1. Kamida biri 1 bo‘lsa 1 chiqaring.|=ЕСЛИ(ИЛИ(0=1;1=1);1;0)|1|Natijani ikkala belgi 0 bo‘lgan holatda sinang.
Musbat farq|Reja 450, amalda 480. Ortiqcha xarajatning modulini toping.|=ABS(450-480)|30|ABS ishorani olib tashlaydi. Yo‘nalish uchun asl farqni saqlang.
To‘liq qutilar|97 dona tovar 12 tadan joylanadi. Nechta to‘liq quti chiqadi?|=ЦЕЛОЕ(97/12)|8|Musbat sonni pastga yaxlitlang.
Qoldiq|97 donani 12 tadan ajratganda nechta dona ortadi?|=ОСТАТ(97;12)|1|Quti soni × 12 + qoldiq 97 ga teng bo‘lishi kerak.
Og‘irlikli tannarx|10 dona 20 dan va 30 dona 40 dan. Bir dona o‘rtacha tannarxi qancha?|=(10*20+30*40)/(10+30)|35|Jami qiymatni jami miqdorga bo‘ling.
Ko‘paytmalar yig‘indisi|A2:A3 da 2,3 va B2:B3 da 8,9. Jami qiymat qancha?|=СУММПРОИЗВ(A2:A3;B2:B3)|43|Har bir juft ko‘paytiriladi va natijalar qo‘shiladi.
Oraliq jami|Filtrdan keyin A2:A4 da 15 va 18 ko‘rinadi, 9 yashirilgan. Jami qancha?|=ПРОМЕЖУТОЧНЫЕ.ИТОГИ(109;A2:A4)|33|109 yashirilgan satrlarni ham tashlab ketadi.
Foiz o‘sishi|Daromad 400 dan 500 ga oshdi. O‘sishni foiz sonida yozing.|=(500/400-1)*100|25|Foiz formatida 100 ga qayta ko‘paytirmang.
Solishtirma nazorat|12 ta mahsulot 40 dan, 8 tasi 65 dan. Hujjat 990. Hisobdan hujjatni ayiring.|=12*40+8*65-990|10|Nol bo‘lmagan farq chiqsa, narx va miqdorni alohida tekshiring.
#Qidiruv va bog‘lash
Kalit o‘rni|A2:A5 da 41,19,25,11. 25 nechanchi qiymat?|=ПОИСКПОЗ(25;A2:A5;0)|3|0 aniq qidiradi. Satr raqami bilan oraliqdagi o‘rinni adashtirmang.
Ustundan olish|B2:B4 da 90,50,80. Ikkinchi qiymatni toping.|=ИНДЕКС(B2:B4;2)|50|B2 birinchi o‘rin bo‘ladi.
Gorizontal qidiruv|A1:C1 da 1,2,3 va pastida 40,60,80. 3-oy savdosini toping.|=ГПР(3;A1:C2;2;0)|80|Kalit yuqori qatorda turadi.
Pog‘onali tarif|Chegaralar 0,100,200. Tariflar 2,4,6. 160 ga qaysi tarif tushadi?|=ВПР(160;A2:B4;2;1)|4|Chegaralarni o‘sish tartibida saqlang. Yaqin moslik eng katta mos quyi chegarani tanlaydi.
Matritsa|A1:B2 da birinchi satr 2,3 va ikkinchisi 4,5. 2-satr 1-ustun?|=ИНДЕКС(A1:B2;2;1)|4|Avval satr, so‘ng ustun yoziladi.
Varaq bog‘lash|Bank varag‘i B3 da 750. Kassada 250. Jami mablag‘ qancha?|=Bank!B3+250|1000|Varaq nomidan so‘ng undov belgisi keladi.
Yo‘q kod|A2:B3 dagi kodlar 1,2. 9 yo‘q bo‘lsa −1 qaytaring.|=ЕСЛИОШИБКА(ВПР(9;A2:B3;2;0);-1)|-1|Yangi kodni ma’lumotnomaga qo‘shib qayta tekshiring.
Juft kalit|A ustunida 1,1,2 va B da 5,6,5. 1 va 5 juftligi necha marta bor?|=СЧЁТЕСЛИМН(A2:A4;1;B2:B4;5)|1|Ikki ustun bitta hujjatni birgalikda aniqlaydi.
Tartib raqami|A2:A5 da 70,90,80,10. 80 ning kamayish bo‘yicha o‘rni?|=РАНГ.РВ(80;A2:A5;0)|2|Eng katta qiymat 1-o‘rinni oladi.
Eng katta ikkinchi summa|A2:A5 ga 15,90,22,34 yozing. Ikkinchi kattasi qaysi?|=НАИБОЛЬШИЙ(A2:A5;2)|34|Bir xil maksimumlar bo‘lsa ikkinchi o‘rin ham maksimumga teng bo‘lishi mumkin.
Tanlash|2-ssenariyni tanlang. Sotuv variantlari 80,100,130.|=ВЫБОР(2;80;100;130)|100|Tanlash indeksi 1 dan boshlanadi.
Narx auditi|Kod 7 narxi 140. Sotuvda 145 dan 6 dona. Ortiqcha summani toping.|=(145-140)*6|30|Narxni ma’lumotnomadan olib, farqni sotilgan miqdorga ko‘paytiring.
#Matn va sana
Kod uzunligi|00127 matnida nechta belgi bor?|=ДЛСТР("00127")|5|Importdan oldin kod ustunini matn turiga o‘tkazing.
Chap qism|5110-UZS dan schyot raqamini son qilib ajrating.|=ЗНАЧЕН(ЛЕВСИМВ("5110-UZS";4))|5110|Chapdan to‘rtta belgi olinadi.
O‘ng qism|INV-045 dan oxirgi uch raqamni songa aylantiring.|=ЗНАЧЕН(ПРАВСИМВ("INV-045";3))|45|Boshlang‘ich nollar zarur bo‘lsa matn holida qoldiring.
Oraliq matn|UZ-27-A ichidagi raqamli qismni ajrating.|=ЗНАЧЕН(ПСТР("UZ-27-A";4;2))|27|To‘rtinchi belgidan boshlab ikkita belgi olinadi.
Bo‘shliq|“  A   B  ” matnini tozalagandan keyin uzunlik qancha?|=ДЛСТР(СЖПРОБЕЛЫ("  A   B  "))|3|Ichki bo‘shliqlar bittaga qisqaradi.
Sanalar farqi|2026-yil 4-martdan 19-martgacha necha kun o‘tdi?|=ДАТА(2026;3;19)-ДАТА(2026;3;4)|15|Natijani son formatida ko‘rsating.
Oy oxiri|2024-yil fevralning oxirgi kuni nechanchi sana?|=ДЕНЬ(КОНМЕСЯЦА(ДАТА(2024;2;1);0))|29|0 ayni oyni bildiradi. Kabisa yili bilan sinang.
Ish kunlari|2026-yil 5–11-yanvarda faqat shanba va yakshanbani chiqaring. Ish kunlari nechta?|=ЧИСТРАБДНИ(ДАТА(2026;1;5);ДАТА(2026;1;11))|5|Haqiqiy jadvalda bayramlarni alohida oraliq orqali kiriting.
#Tozalash va nazorat
Shartli format|A2:A5 ga −2,0,5,−8 yozing. Manfiylar nechta?|Главная → Условное форматирование → Меньше → 0|2|Nol ranglanmaganini tekshiring.
Kiritish cheklovi|Chegara 1–12. 0,1,12,13 dan nechta qiymat qabul qilinadi?|Данные → Проверка данных → Целое число|2|Xato ogohlantirishini Стоп ga o‘rnating.
Ro‘yxat|Naqd, Karta, Bank, Bank. Nechta noyob tanlov kerak?|Данные → Проверка данных → Список|3|Manba uchun takrorsiz oraliq tanlang.
Dublikatlar|11,12,11,13,11 kodlaridan takrorlarni olib tashlang. Nechta qoldi?|Данные → Удалить дубликаты|3|Avval nusxa yarating. Kalit ustunlarini ongli tanlang.
Aqlli jadval|6 satrli jadvalga pastdan 3 satr qo‘shing. Sarlavhasiz nechta satr bo‘ladi?|Ctrl + T → Таблица с заголовками|9|Yangi satrda hisob ustuni avtomatik to‘lganini tekshiring.
Ustunlarga ajratish|A;5110;900;UZS yozuvini ajrating. Nechta maydon chiqdi?|Данные → Текст по столбцам → Разделитель|4|Ajratkich sifatida nuqtali vergulni belgilang.
Saralash|30,80,45,90 ni kamayish tartibida joylang. Uchinchi son?|Данные → Сортировка → По убыванию|45|Hujjatlar aralashmasligi uchun butun jadvalni tanlang.
Filtr|45,60,70,90 orasidan 50 dan katta, 80 dan kichiklarini toping. Jami qancha?|Ctrl + Shift + L → Числовые фильтры → Между|130|Ko‘rinadigan qatorlar uchun 109 kodidan foydalaning.
Bo‘sh qiymatlar|8 satrning 3 tasi bo‘sh. To‘ldirilganlari nechta?|=СЧЁТЗ(A2:A9)|5|Bo‘sh satr va nol boshqa-boshqa qiymatdir.
Nazorat reyestri|100,150,150,90. Ikkinchi 150 aynan takroriy hujjat. To‘g‘ri jami qancha?|Hujjat ID bo‘yicha takrorni ajrating|340|Faqat summaga qarab dublikat o‘chirmang.
#Pivot va diagrammalar
Hududlar kesimi|A hududda 12 va 17, B da 8. A jami qancha?|Вставка → Сводная таблица → Строки: hudud → Значения: summa|29|Natija Сумма bo‘lsin, Количество emas.
Oy bo‘yicha guruh|Yanvar 40,60. Fevral 80. Yanvar jami?|Дата → Группировать → Годы, Месяцы|100|Turli yillar aralashmasligi uchun yilni ham tanlang.
Davrlar farqi|Yanvar 120, fevral 165. O‘sish summasi qancha?|Показать значения как → Отличие от → Предыдущий|45|Bazaviy maydon sifatida oyni tanlang.
Hisoblanadigan maydon|Tushum 900, tannarx 630. Yalpi foyda?|Анализ → Поля, элементы и наборы → Вычисляемое поле|270|Foyda = Tushum − Tannarx.
Kesim|A mahsulot 30 va 40, B 90. Faqat A tanlansa qancha qoladi?|Анализ → Вставить срез → Mahsulot|70|Filtrni tozalagach 160 qaytishi kerak.
Diagramma|Toshkent 85, Buxoro 60, Navoiy 45. Eng katta va kichik ustun farqi?|Вставка → Сводная диаграмма → Гистограмма|40|Nolga asoslangan o‘q miqyosni buzmaydi.
Yangilash|Jami 360. Manbaga 70 qo‘shildi. Yangilangach jami?|Данные → Обновить все|430|Manba Ctrl+T jadvali bo‘lsa yangi satrlar ham qamrab olinadi.
Qarz yoshi|10 kunlik 80, 45 kunlik 90 va 62 kunlik 30. 30 kundan oshgan jami?|Satrlar → Yosh guruhi, Qiymatlar → Qarz|120|Chegaradagi 30-kunni bir guruhga kiriting.
Panel|Daromad 400, xarajat 310. Sof oqim qancha?|Срез → Подключения к отчетам|90|Bitta kesim ikki jadvalni bir paytda yangilasin.
Savdo tahlili|Jami 800, filial 240. Ulushi necha foiz?|Показать значения как → % от общей суммы|30|Barcha filiallar ulushini qo‘shib 100% ni tekshiring.
#Amaliy buxgalteriya
Tabel|22 ish kunidan 3 kun kelmagan. Ishlagan kunlari?|=22-3|19|Tabel belgilarini sanab reja bilan yarashtiring.
Vaqtbay haq|Oylik 4400000, reja 22, amalda 20 kun. Hisoblangan haq?|=4400000/22*20|4000000|Bir kunlik summani oraliqda yaxlitlamang.
Mukofot|3 mln asosiy haq, shartli 15% mukofot. Mukofot qancha?|=3000000*15%|450000|Stavkani alohida katakka yozing.
Sof to‘lov|4 mln hisoblandi, 480 ming ushlanma, 1 mln bo‘nak. Qancha to‘lanadi?|=4000000-480000-1000000|2520000|Bo‘nakni ikki marta ayirmang.
Ish haqi nazorati|Ikki xodimga 1000 va 1300. Bankdan 2250. Qancha to‘lanmagan?|=1000+1300-2250|50|To‘lovlarni xodim ID bo‘yicha tekshiring.
Ombor kirimi|Qoldiq 20 dona, ikki kirim 35 va 15. Mavjud miqdor?|=20+35+15|70|O‘lchov birliklarini tenglashtiring.
Ombor chiqimi|70 donadan 25 sotildi, 2 qaytdi. Qoldiq?|=70-25+2|47|Qaytgan sotuv omborga kiradi.
Transport xarajati|500 birlik yuk xarajatidan 30/100 qism mahsulotga tegishli. Ulushi?|=500*30/100|150|Taqsimlash bazasini hujjatlashtiring.
Birlik tannarxi|100 dona uchun 9000 xarid va 600 yetkazish. Bir dona qiymati?|=(9000+600)/100|96|Qo‘shimcha xarajat faqat bir marta qo‘shilsin.
Inventarizatsiya|Daftarda 125, sanashda 119. Kamomad necha dona?|=125-119|6|Farqni tekshirishdan oldin oxirgi kirimni solishtiring.
Debitorlar|Boshlang‘ich 450, sotuv 300, tushum 500. Yakuniy qarz?|=450+300-500|250|Mijoz va shartnoma kesimida hisoblang.
Kreditorlar|Qarz 800, xarid 350, to‘lov 400. Yakuniy majburiyat?|=800+350-400|750|Yetkazib beruvchi dalolatnomasi bilan solishtiring.
Bo‘nak|1200 oldindan to‘landi. 950 lik tovar olindi. Qolgan bo‘nak?|=1200-950|250|Bo‘nakni mos shartnomaga bog‘lang.
Qisman to‘lov|Hujjat 2400, ikki to‘lov 450 va 850. Ochiq summa?|=2400-450-850|1100|Barcha to‘lovlarni ID bo‘yicha jamlang.
Jurnal tengligi|Debet 400 va 600. Kredit 750 va 220. Debet minus kredit?|=400+600-750-220|30|Har bir provodka bo‘yicha nomuvofiqlikni qidiring.
Aktiv saldo|Boshlang‘ich debet 600, debet 200, kredit 350. Oxirgi saldo?|=600+200-350|450|Aktiv hisobdagi kamayish kreditda aks etadi.
Passiv saldo|Kredit qoldig‘i 500, kredit 250, debet 130. Yakuniy kredit?|=500+250-130|620|Passiv hisobda kredit ko‘payishni bildiradi.
Balans|Aktivlar 9000, majburiyatlar 3500. Kapital?|=9000-3500|5500|Aktivlar = kapital + majburiyatlar.
Moliyaviy natija|Sotuv 7000, tannarx 4300, davr xarajati 1100. Boshqa moddalar yo‘q. Foyda?|=7000-4300-1100|1600|Daromadni pul tushumidan ajrating.
Pul oqimi|Boshlanish 300, kirim 600, chiqim 780. Oxirgi mablag‘?|=300+600-780|120|Bank va kassa o‘rtasidagi ichki o‘tkazmalarni ikki marta sanamang.
#1C va Excel
Qaydnomani chiqarish|1C dan 28 qator, ulardan 2 tasi sarlavha va 1 tasi jami. Tafsilot nechta?|Оборотно-сальдовая ведомость → Сохранить как → XLSX|25|Asl faylni saqlang, nusxada ishlang.
Ierarxiya|Jami 400, ichki schyotlar 250 va 150. Haqiqiy aylanma qancha?|Faqat eng past tafsilot darajasini tanlang|400|Oraliq jamilar takroriy hisobga olib keladi.
Schyot formati|0160 kodini 4 xonali matnga aylantirgach uzunligi qancha?|=ДЛСТР(ТЕКСТ(160;"0000"))|4|Importda matn turini belgilang.
Karta|Schyot kartasida 150,250 debet va 190 kredit. Sof o‘zgarish?|=150+250-190|210|Boshlang‘ich saldoni aylanmaga qo‘shmang.
Kontragentlar|A firmasi 3 yozuv, B 2 yozuv. Noyob STIRlar soni har firmaga bittadan bo‘lsa?|Данные → Дополнительно → Только уникальные записи|2|Nomning yozilishi farq qilishi mumkin.
Bank bilan tekshiruv|Bankda 1600, 1C da 1550. Farq?|=1600-1550|50|Sana, raqam va summa bo‘yicha qidiring.
Kassa eksporti|Kirim 580 va 90, chiqim 400. Sof aylanma?|=580+90-400|270|Kirim va chiqim ustunlarini alohida jamlang.
Valyuta qaydi|20 USD 12400 kursda, qayta hisoblash 12500 da. Aktivdagi o‘sish?|=20*(12500-12400)|2000|O‘quv kurslari shartli. Har valyutani alohida guruhlang.
Dublikat provodka|60 tadan 2 ta bir xil ID va 40 lik boshqa hujjat. Bittadan qoldirilsa jami?|=60+40|100|Bitta hujjatda bir nechta qonuniy satr bo‘lishi mumkin. Satr ID ni ham solishtiring.
Oy yopilishi|Yakuniy saldo 780, yangi oy boshlanishi 760. Oldingi oy minus yangi oy?|=780-760|20|Davr va tashkilot filtrlarini tenglashtiring.
#Power Query
Import|8 satrning 1 tasi sarlavha. Ma’lumotlar nechta?|Данные → Из таблицы → Использовать первую строку как заголовки|7|Sarlavha allaqachon ko‘tarilgan bo‘lsa, amalni takrorlamang.
Tur berish|Matn bo‘lgan 12 va 13 ni songa aylantirib qo‘shing.|Тип данных → Целое число|25|Kalit matn, summa son bo‘lsin.
CSV ajratkich|01;ABC;150;UZS satri nechta ustunga ajraladi?|Данные → Из текста/CSV → UTF-8 → ;|4|Oldindan ko‘rishda o‘zbek harflarini tekshiring.
Hududiy format|12,50 va 2,50 ni vergulli kasr sifatida o‘qing. Jami?|Изменить тип → С использованием локали → Русский|15|Nuqta va vergulni butun faylda almashtirmang.
Tozalash|“ A ”, “A”, “B” ni tozalang. Noyob kalit nechta?|Text.Trim([Kod])|2|Bo‘shliqni olib, takrorni keyin tekshiring.
Ustun ajratish|A-11-22 ni har chiziqdan ajrating. Ustun soni?|Разделить столбец → По разделителю|3|Ajratkichning barcha uchrashuvlarini tanlang.
Append|8 va 11 satrli oylik fayllarni ostma-ust qo‘shing. Satrlar soni?|Table.Combine({Yanvar, Fevral})|19|Ustun nomlari mos bo‘lishi kerak.
Merge|Chapda A,B,C va o‘ngda A,C. Ichki birlashmada satr nechta?|Объединить запросы → Внутреннее|2|Kalitlar ikkala tomonda ham yagona bo‘lsin.
Mos kelmaganlar|Chap A,B,C,D va o‘ng A,D. Faqat chapda nechta?|JoinKind.LeftAnti|2|Teskari yo‘nalishni ham tekshiring.
Ko‘payib ketgan satrlar|Chapda A,B o‘ngda A,A,B. Kengaytirilgan ichki birlashma nechta satr?|Развернуть → ID|3|O‘ng kalitdagi dublikat jamini oshiradi.
Guruhlash|A guruhi 40 va 60, B 80. A yig‘indisi?|Группировать по → Сумма|100|Guruhlashdan oldin va keyin umumiy jami teng bo‘lsin.
Maxsus ustun|Narx 25, miqdor 9. Summa?|Добавление столбца → Настраиваемый столбец → [Narx]*[Miqdor]|225|Bo‘sh qiymatlar null natija berishi mumkin.
Papkadan yuklash|3 ta faylda 12 tadan satr. Umumiy satr?|Данные → Из папки → Объединить|36|Vaqtinchalik va yakuniy hisobot fayllarini filtrlang.
Yangilash|Jadval 36 qator. Yana 8 qator qo‘shildi. Natija?|Данные → Обновить все|44|Yangi manbani saqlab, yangilang. Satr sonini qayta sanang.
Bank va 1C|Kalitlar teng, bank 900 va 600, 1C 900 va 550. Jami farq?|Полное внешнее соединение → [Bank]-[Hisob]|50|Mos, farqli va faqat bir tomondagi yozuvlarni ajrating.
#Power Pivot va DAX
Model|5 mijoz 20 savdoga bog‘langan. Mijozlar jadvalida noyob kalitlar nechta?|Power Pivot → Управление → Представление диаграммы|5|Bog‘lanish bir mijozdan ko‘p sotuvga boradi.
Satrlarni sanash|Savdo jadvalida 8 ta hujjat har biri 2 satrdan. Satr soni?|COUNTROWS(Savdo)|16|Hujjat soni satr sonidan farq qiladi.
Noyob mijoz|A,A,B,C,C savdolarida mijozlar nechta?|DISTINCTCOUNT(Savdo[ID])|3|Bo‘sh kalit ham hisoblanishi mumkin.
Yig‘indi o‘lchovi|Summa ustuni 120,80,50. Tushum?|Tushum := SUM(Savdo[Summa])|250|O‘lchov filtr kontekstida qayta hisoblanadi.
SUMX|2 dona 15 dan, 3 dona 20 dan. Savdo qiymati?|SUMX(Savdo, Savdo[Soni]*Savdo[Narx])|90|SUMX ifodani har bir satrda hisoblaydi.
Marja|Foyda 90, tushum 450. Marja necha foiz?|DIVIDE([Foyda],[Tushum],0)|20|O‘lchovni foizda formatlang. Nol maxraj holatini tekshiring.
CALCULATE|Buxoro 130 va 40, Navoiy 90. Buxoro tushumi?|CALCULATE([Tushum],Savdo[Hudud]="Buxoro")|170|Filtr ayni ustundagi kontekstni o‘zgartiradi.
Filtrni olib tashlash|Hudud A 30, B 70. Hudud filtri olib tashlansa jami?|CALCULATE([Tushum],ALL(Savdo[Hudud]))|100|Boshqa ustun filtrlari saqlanadi.
Bog‘liq narx|Tovar jadvalida narx 70. Sotuv 3 dona. Qiymat?|Savdo[Soni]*RELATED(Tovar[Narx])|210|Hisoblangan ustun uchun faol bog‘lanish kerak.
Yil boshidan|Yanvar 80, fevral 120, mart 60. Martgacha jami?|TOTALYTD([Tushum],Sana[Kun])|260|Uzluksiz sana jadvali va faol aloqa yarating.
#Power BI
Excel manba|Faylda 9 va 11 satrli ikki davr. Birlashtirilgan satrlar?|Получить данные → Excel → Преобразовать данные → Добавить запросы|20|Bir xil ustun nomlarini tekshiring.
Fakt jadvali|4 buyurtma har biri 3 mahsulot. Har mahsulotga bitta satr. Satrlar?|Модель → Savdo|12|Bitta satr nimani anglatishini avval belgilang.
O‘lcham jadvali|Tovarlar A,A,B,B,C,D. Ma’lumotnomada nechta satr?|Ссылка → Удалить дубликаты|4|Tovar identifikatorini yagona qiling.
Bog‘lanish|A mijoz 2 marta, B 3 marta sotib olgan. A filtrida savdo satrlari?|Модель → ID → 1:*|2|Filtr yo‘nalishini mijozdan savdoga sozlang.
KPI kartasi|Reja 500 va amalda 450. Bajarilish foizi?|Карточка → DIVIDE([Amal],[Reja])|90|Foiz formatini tanlang.
Chiziqli grafik|Oylar bo‘yicha 100,130,90. Eng yuqori oy raqami?|Линейная диаграмма → X: Oy, Y: Tushum|2|Oy nomlarini oy raqami bo‘yicha saralang.
Ustunli grafik|A 240, B 180, C 150. Ikki yetakchi jami?|Гистограмма → Сортировать по убыванию|420|Vizualdagi tartibni manba bilan solishtiring.
Kesim filtri|A 140, B 80, C 50. A va C tanlandi. Tushum?|Срез → Hudud|190|Ctrl orqali bir necha qiymatni tanlang.
Matritsa|A hudud yanvar 50 fevral 40, B hudud yanvar 70. Yanvar jami?|Матрица → Строки: Hudud, Столбцы: Oy|120|Ustun jami ikkala hududni o‘z ichiga olsin.
Drill down|Yil 1200, choraklar teng. Bir chorak qancha?|Иерархия дат → Квартал|300|Pastga tushish belgisi orqali davrni aniqlashtiring.
Top N|Savdolar 80,70,60,20. Top 3 jami?|Фильтры → Первые N → 3 → Применить|210|Saralash o‘lchovini Tushum qiling.
Foyda o‘lchovi|Tushum 780, tannarx 510. Foyda?|Foyda = [Tushum]-[Tannarx]|270|Alohida kartalardagi sonlar bilan solishtiring.
Rentabellik|Foyda 150, tannarx 600. Xarajat rentabelligi foizda?|DIVIDE([Foyda],[Tannarx])|25|Marja maxraji tushum, bu yerda tannarx.
Vizual ta’sir|Jami 1000, A hudud 400. Kesim ta’siri o‘chirilgan kartada nima qoladi?|Формат → Изменить взаимодействия → Нет|1000|Ikkinchi kartada filtrni saqlab solishtiring.
Rahbar hisoboti|Hisobot 820, manba 845. Manba minus hisobot?|Очистить фильтры → Обновить|25|Farqni aniqlang, sabab va taklifni yozing.
#VBA va makroslar
Makros yozish|A1 ga 15 yozishni yozib oling. Qayta ishlaganda A1 nechaga teng?|Разработчик → Запись макроса → Остановить запись|15|O‘zingiz yaratgan faylni XLSM ko‘rinishida saqlang.
Range|A1 ga 8 ning kvadratini chiqaring.|Range("A1").Value = 8 ^ 2|64|Alt+F11 → Insert → Module. Kodni Sub Hisob() va End Sub orasiga yozing.
Cells|B3 ga 45 yozing. Uning ustun raqami?|Cells(3, 2).Value = 45|2|Birinchi argument satr, ikkinchisi ustun.
O‘zgaruvchi|Long turidagi n ga 12 berib 5 oshiring. Natija?|Dim n As Long: n = 12: n = n + 5|17|Option Explicit o‘zgaruvchi nomidagi xatoni aniqlashga yordam beradi.
Shart|Qarz 120, limit 100. Limitdan oshgan qism qancha?|If qarz > 100 Then ortiq = qarz - 100|20|Chegarada ham sinang. O‘zgaruvchilarni oldindan e’lon qiling.
For sikli|2 dan 6 gacha har bir i ni yig‘ing. Natija?|For i = 2 To 6: s = s + i: Next i|20|Boshlang‘ich s = 0. Har ikki chegara hisobga kiradi.
Oxirgi satr|A1:A8 to‘la. A ustunida oxirgi satr raqami?|Cells(Rows.Count,1).End(xlUp).Row|8|Ustun bo‘sh bo‘lganda alohida nazorat qo‘shing.
WorksheetFunction|A1:A3 da 5,10,15. Makros jami?|Application.WorksheetFunction.Sum(Range("A1:A3"))|30|Avval qiymatlarni son ekanini tekshiring.
Satr siljishi|A3 dan 4 satr pastga tushilsa qaysi satr?|Range("A3").Offset(4,0).Row|7|Offset nisbiy siljish beradi.
Hisobot makrosi|Har 3 varaqda 8 tadan satr. Jami satr?|For Each sh In ThisWorkbook.Worksheets: n = n + 8: Next sh|24|Natija varag‘ini manbalardan chiqarib tashlang.
#SQL asoslari
SELECT|Savdo jadvalida 7 satr va 4 ustun. Faqat ID olinsa satrlar soni?|SELECT id FROM savdo|7|Ustun tanlash takroriy satrlarni o‘chirmaydi.
WHERE|Summalar 90,120,130. 100 dan kattalar nechta?|SELECT COUNT(*) FROM savdo WHERE summa > 100|2|Teng qiymat kirmaydi.
ORDER BY|Summalar 15,60,20. Kamayish tartibida birinchi qiymat?|SELECT summa FROM savdo ORDER BY summa DESC LIMIT 1|60|Misollar SQLite sintaksisida.
SUM|Summalar 70,90,10. Jami?|SELECT SUM(summa) FROM savdo|170|SUM bo‘sh NULL qiymatlarni o‘tkazib yuboradi.
COUNT DISTINCT|ID lar A,A,B,D. Noyob ID soni?|SELECT COUNT(DISTINCT id) FROM savdo|3|NULL bu hisobga kirmaydi.
GROUP BY|Hudud A ikki, B uch, C bir marta. Natijada nechta guruh?|SELECT hudud, SUM(summa) FROM savdo GROUP BY hudud|3|Har guruh bitta satr qaytaradi.
HAVING|Guruh jamlari 50,110,180. 100 dan katta guruh nechta?|SELECT hudud FROM savdo GROUP BY hudud HAVING SUM(summa)>100|2|HAVING guruhlashdan keyingi shart.
INNER JOIN|Savdo ID 1,1,2,3 mijozlar 1,2. Mos satrlar soni?|SELECT * FROM savdo s JOIN mijoz m ON s.id=m.id|3|Har mos juft bitta satr beradi.
LEFT JOIN|Chapda 4 satr, o‘ngdagi noyob kalitlardan faqat 2 tasi mos. Natija satrlari?|SELECT * FROM savdo s LEFT JOIN mijoz m ON s.id=m.id|4|Mos kelmagan o‘ng qiymatlar NULL.
CASE|Qarzlar 30,0,40,0. Ochiq qarzlar soni?|SELECT SUM(CASE WHEN qarz>0 THEN 1 ELSE 0 END) FROM savdo|2|Har musbat satrga 1 bering.
#Moliyaviy model
Tushum rejasi|300 dona 45 dan sotiladi. Tushum?|=300*45|13500|Narx va hajmni parametr qiling.
O‘zgaruvchan xarajat|Birlik xarajati 26, hajm 300. Jami?|=26*300|7800|Hajm nol bo‘lganda natija nol bo‘lsin.
Marjinal daromad|Narx 45, o‘zgaruvchan xarajat 26. Birlik hissasi?|=45-26|19|Bu summa doimiy xarajatni qoplashga yo‘naladi.
Zararsizlik nuqtasi|Doimiy xarajat 3800, birlik hissasi 19. Necha dona kerak?|=3800/19|200|Kasr chiqsa butun donagacha yuqoriga yaxlitlang.
Xavfsizlik zaxirasi|Savdo 300 dona va zararsizlik 200 dona. Farq?|=300-200|100|Savdo pasayishi uchun zaxirani donada ko‘rsating.
Amortizatsiya|Qiymat 11000, qoldiq 1000, muddat 5 yil. Yillik teng summa?|=(11000-1000)/5|2000|Shartli modelda butun yil hisoblangan.
Aylanma kapital|Joriy aktiv 7000, qisqa majburiyat 4500. Sof kapital?|=7000-4500|2500|Bir xil sanadagi qoldiqlarni oling.
Diskont|Bir yil keyingi 1100 ni 10% shartli stavkada bugungi qiymatga keltiring.|=1100/(1+10%)|1000|Davr va stavka birligi bir xil bo‘lsin.
NPV|Bugun 800 sarf, bir yil keyin 1100 tushum. Stavka 10%. Sof joriy qiymat?|=ЧПС(10%;1100)-800|200|Nolinchi davr xarajatini funksiya tashqarisida ayiring.
Sezgirlik|100 dona, narx 50 dan 54 ga chiqdi. Boshqa omillar teng. Tushum farqi?|=100*(54-50)|400|Bitta parametrni almashtirib boshqa shartlarni saqlang.
#Portfolio loyihalari
Ish haqi jadvali|3 xodimga 2500 dan, ushlanma har biriga 200. Sof jami?|=3*(2500-200)|6900|Tabel, hisob va to‘lov varaqlarini bog‘lang.
Ombor kartasi|20 dona boshlanish, 45 kirim, 12 chiqim. Qoldiq?|=20+45-12|53|Mahsulot va ombor kesimida harakatlar jurnalini tuzing.
Debitorlar yoshi|60 kundan katta ikki qarz 120 va 240. Jami?|=120+240|360|Muddat va qoplash rejasini chiqaring.
Kreditorlar jadvali|Uchta to‘lov 140,220,190. Byudjet 500. Yetishmovchilik?|=140+220+190-500|50|To‘lov kalendarini tuzing va ustuvorlik bering.
Bank solishtiruvi|Bank 900, 1C 950. Bankda yo‘q to‘lov hajmi?|=950-900|50|Power Query orqali ikki tomonlama anti-join qiling.
Aylanma-saldo|Jami debet 7000 va kredit 6980. Tafovut?|=7000-6980|20|Xato hujjatga tushish uchun filtr qo‘shing.
Balans loyihasi|Asosiy vositalar 600, zaxira 300, bank 400. Jami aktiv?|=600+300+400|1300|Schyotlarni balans satrlariga bog‘lang va nazorat farqini qo‘shing.
Foyda va zarar|Tushum 2000, tannarx 1100, boshqa xarajat 400. Natija?|=2000-1100-400|500|Har bir moddani alohida satrda va oylar kesimida chiqaring.
Pul oqimlari|Operatsion 500, investitsion −280, moliyaviy 70. Sof oqim?|=500-280+70|290|Boshlang‘ich va yakuniy bank qoldig‘i bilan tekshiring.
Soliq modeli|Shartli misol. Baza 8000, mashq stavkasi 5%. Summa?|=8000*5%|400|Bu o‘quv stavkasi. Stavka uchun alohida kiritish katagi ajrating.
Narx kalkulyatsiyasi|Tannarx 120, ustama 25%. Narx?|=120*(1+25%)|150|Ustama va sotuv marjasini alohida ko‘rsating.
IFRS bo‘yicha mashq|Zaxira tannarxi 800, sof sotish qiymati 740. Shart bo‘yicha kichigini oling. Kamayish qancha?|=800-МИН(800;740)|60|IAS 2 mashqida har mahsulot uchun ikki bahoni solishtiring.
Power BI paneli|Sotuv rejasi 900, amalda 990. Bajarilish foizi?|=990/900*100|110|Kartalar, oylar grafigi va hudud kesimini ulang.
Byudjet nazorati|Reja 850, xarajat 1020. Ortiqcha xarajat foizi?|=(1020/850-1)*100|20|Eng katta uchta og‘ishni izohlang.
Yakuniy himoya|Boshlanish 1500, tushum 3800, chiqim 2950. Yakuniy qoldiq?|=1500+3800-2950|2350|Manba, hisob, dashboard va nazoratni birlashtiring. Portfolio bo‘limida uchta xulosa va faylni saqlang.`
for(let l of raw.split('\n')){
 if(l.startsWith('#')){modules.push(l.slice(1));continue}
 const [title,q,formula,n,tip]=l.split('|')
 lessons.push({id:lessons.length+1,m:modules.length-1,title,q,formula,n:+n,tip})
}
