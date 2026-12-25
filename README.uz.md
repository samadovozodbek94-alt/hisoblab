![HisobLab](hisoblab-banner.png)

[English](README.md) · [Saytni ochish](https://hisoblab.ozod-samadov-3154.chatgpt.site) · [Oflayn nusxa](https://github.com/samadovozodbek94-alt/hisoblab/releases/latest) · [Sinov darsi](PILOT.md)

# HisobLab bilan Excel o‘rganish

HisobLab’da buxgalteriya misollari orqali Excel bilan ishlashni mashq qilasiz. 15 bobdagi 180 ta darsda nazariya, namuna, amaliy mashq va test bor. Har bir Excel andozasida beshta mustaqil topshiriq berilgan.

## Birinchi mashq

1. **Kurslar → Excel asoslari → Katak havolalari** bo‘limini oching.
2. B2 katakda dollar kursi 12 500 so‘m, B5 katakda 8 dollar bo‘lsin. C5 katakka `=B5*$B$2` yozsangiz, natija 100 000 so‘m chiqadi.
3. Formulani keyingi qatorga ko‘chiring. B5 havolasi B6 ga o‘tadi, kurs yozilgan $B$2 o‘zgarmaydi.
4. Simulyatorda tajriba qiling. Dars natijasini saqlash uchun asosiy mashqni bajaring.

![HisobLab simulyatori](simulator.png)

## 2.4 versiyasidagi Ustaxona

Chap menyudagi **Ustaxona** bo‘limi o‘zbek, rus va ingliz tillarida ishlaydi. Asosiy darslar o‘zbek tilida. Jonli saytda bo‘lim hali ko‘rinmasa, 2.4 relizining tayyor ZIP faylini oling.

- **Tarjimon** bo‘limida `=СУММ(A2;B2)` ni RU → EN yo‘nalishida kiriting. Natija `=SUM(A2,B2)`. 42 juft funksiya bor. Tarjimon ifodani hisoblamaydi.
- **Provodkalar** bo‘limida bank, kassa, xaridor va yetkazib beruvchi bilan bog‘liq uchta vaziyatda debet va kreditni tanlang. Mashqlar [21-son BHMS](https://lex.uz/uz/acts/-7282737) asosida soddalashtirilgan.
- **Guruh** bo‘limida o‘qituvchi dars oralig‘ini belgilaydi. O‘quvchilar roziligi bilan olingan kunlik hisobotlarni bitta qurilmada jamlash mumkin. [Yo‘riqnoma](PILOT.md)

## Loyiha bilan ishlash

Node.js 24 va npm o‘rnatilgan kompyuterda `npm ci`, so‘ng `npm run check` buyrug‘ini bajaring. [Dasturchilar uchun](DEVELOPMENT.md) · [Hissa qo‘shish](CONTRIBUTING.md) · [Xavfsizlik](SECURITY.md)

Dastur kodi MIT litsenziyasida. Darslar, testlar, Excel andozalari va brendga bo‘lgan huquqlar saqlanadi. [Batafsil shartlar](RIGHTS.md)

## Saytni ochish

Arxivni alohida papkaga chiqaring. HisobLab.html faylini Chrome yoki Edge orqali oching. 15 ta modul, 180 ta asosiy dars, simulyator, Excel andozalari va testlar oflayn ishlaydi. Serverga bog‘liq xizmatlar faqat onlayn nusxada mavjud.

## Eski versiyadan ko‘chish

1. Eski nusxada Sozlamalar → JSON eksport tugmasi bilan profilingizni saqlang.
2. Yangi nusxada Sozlamalar → JSON import tugmasi orqali shu faylni tanlang. Joriy mahalliy profil almashtirilishini hisobga oling.
3. Statistika, konspektlar va saqlangan darslarni tekshiring. Zaxira faylini saqlab qo‘ying.

Eski va yangi nusxalarni bir vaqtning o‘zida tahrirlamang. Brauzer turli manzildagi fayllar uchun alohida xotiradan foydalanishi mumkin. Eski profilning saqlash kaliti o‘zgarmagan. Import avtomatik sinxronlashni o‘chiradi. Serverdagi qo‘shimcha dars topilmasa, kurslar ro‘yxati ochiladi. Bunday darsning qaydlari va ballari zaxirada qoladi. JSON serverdagi dars matnlari yoki biriktirilgan fayllarni ko‘chirmaydi.

## O‘qish va baholash

Kurslar bo‘limida darsni tanlang. Har bir darsda Nazariya, Namuna, Mashq va Test bor. Asl dars mashqiga to‘g‘ri son yoki formula kiritish 100 ball beradi. Simulyator va “Yangi misol” natijalari profilga yozilmaydi. Statistika eng yaxshi ballni saqlaydi. Alohida testlar tarixga yoziladi.

Har bir dars faylida «Mustaqil 1» dan «Mustaqil 5» gacha beshta mashq bor. Har bir to‘g‘ri bajarilgan varaq 20 ball beradi. 1-darsda «Mustaqil 1» varag‘idagi B2 ni 12700 ga o‘zgartiring, C5:C10, C11 va B16:D17 ni formulalar bilan to‘ldiring. Qolgan barcha mashqlarda javob formulasi H3 ga yoziladi. Manba jadvali o‘zgarsa, tekshiruv shu varaq uchun 0 ball beradi va qaysi katakni tiklash kerakligini ko‘rsatadi. Tahrirlangan XLSX faylini saytga yuklang. Simulyator RU va EN funksiyalarining o‘quv to‘plamini taniydi. Excelning barcha muqobil formulalarini tanimasligi mumkin. M, VBA, SQL, DAX va PBIX ishlari tegishli dasturlarda bajariladi.

Kurs sertifikati uchun 180 ta asosiy darsning har birida kamida 80 ball, yakuniy imtihonda esa kamida 80% to‘g‘ri javob kerak. 360 savolda chegara 288 ta. Sertifikat o‘quv natijasini bildiradi va rasmiy attestatsiya o‘rnini bosmaydi. Onlayn rejimda ismni to‘ldiring, bulutga saqlang va Portfolio → Sertifikat olish tugmasidan foydalaning. Sertifikatni tekshirish va chop etish uchun reyestrga ulanish kerak.

## Qo‘shimcha darslar

Mahalliy tahrir faqat o‘z profilingizda ishlaydi. Administrator sifatida serverga kiritilgan o‘zgarishlarni barcha o‘quvchilar ko‘radi. Mahalliy tahrir bir xil raqamli umumiy darsdan ustun turadi. Asosiy darslarda har mavzuga beshta test va har bir imtihon turida ikkitadan savol ajratilgan. Yakuniy imtihonda dastlab 360 ta savol bor. Eski 180 va 190 savollik urinishlar ham baholanadi.

Yangi darsga oddiy savol va javob kiritish mumkin. Excel andozasi kerak bo‘lsa, “Mustaqil mashq qo‘shish”ni oching. Mashq savolini, jadvalni va nazorat formulasini kiriting. Jadvalga sarlavha va 1–8 qator, har qatorga 1–4 ta ustun kiriting. Ajratgich sifatida | yoki tabulyatsiya ishlating.

Masalan, “Jami xarid qancha?” mashqi uchun quyidagi jadvalni kiriting.

```text
Soni | Narxi
3 | 25
5 | 10
```

Nazorat formulasi `=SUMPRODUCT(A2:A3,B2:B3)` bo‘ladi. Sonli natija 125. Qo‘shimcha PDF yoki XLSX hajmi 350 000 baytdan oshmasligi kerak.

## Administrator uchun

Boshqaruv → Darslar, imtihon va fayllar → Qo‘shimcha imtihon savoli bo‘limida darsni va kerakli sinovlarni tanlang. Har darsda bitta qo‘shimcha savol saqlanadi. Avvalgi versiyada saqlangan savollar dars, modul va tegishli oraliq sinovga qo‘shiladi. Yakuniy imtihonga qo‘shish uchun shu turga alohida belgi qo‘ying. 181-darsdan boshlab qo‘shimcha darslar standart 36 ta oraliq sinovga kirmaydi.

Mavjud D1 uchun yangi jadval shart emas. Eski imtihonlarning kalitlari catalog jadvalidagi examrev yozuvlarida saqlanadi. Ularni o‘chirmang. Server va interfeysni birgalikda 2.3 ga yangilang. Eski sahifalarni yoping. 2.4 zaxirasini avvalgi versiyaga import qilish tavsiya etilmaydi.

## Server va yig‘ish

Loyihani qayta yig‘ish uchun Node.js 24 va npm kerak. Tayyor HTML faylini ochish uchun ularni o‘rnatish shart emas.

```sh
npm ci
npm run workbooks
npm run build
npm test
```

- `npm run build:offline` faqat HisobLab.html faylini yaratadi. Hosting papkasi shart emas.
- `npm run build:server` server modulini, manifestni va bazaga tegishli SQL fayllarini dist ichiga yozadi.
- `npm run build` ikkala nusxani yaratadi. `npm test` yig‘ilgan server va manba kodini tekshiradi.
- Worker kirish fayli `dist/server/index.js`. Arxivdagi `.openai/hosting.json` ko‘chma sozlama bo‘lib, D1 bazasi uchun DB bog‘lanishini belgilaydi. Eski akkauntning loyiha identifikatori yoki maxfiy kalitlari kiritilmagan.
- ChatGPT Sites orqali nashr qilishda ro‘yxatdan o‘tgan loyihaning haqiqiy `project_id` qiymatini manba manifestida saqlang yoki yig‘ish muhitida `SITES_PROJECT_ID` ni belgilang. Qayta yig‘ib, `npm run validate -- --publish` bilan identifikator borligini tekshiring. Bu buyruq saytni internetga chiqarmaydi.
- Yangi D1 bazasini DB nomi bilan bog‘lang. Platforma migratsiyani avtomatik bajarmasa, drizzle papkasidagi SQL fayllarini ketma-ket bir martadan qo‘llang. 2.1 bazasiga yangi migratsiya talab qilinmaydi. Mavjud bazada oldin bajarilgan fayllarni takrorlamang.
- `ADMIN_DIGEST` muhit siriga administrator kalitining SHA-256 hex qiymatini sozlang. Kalit va bulut profili kodini hech kimga bermang. Google orqali kirish uchun administrator panelida ochiq OAuth Web Client ID ni kiriting. Ruxsat berilgan manzil saytning HTTPS manzili bilan mos bo‘lsin.
- QR kod avtomatik joriy sayt manzilidan foydalanadi. Alohida reyestr domeni kerak bo‘lsa, yig‘ishda `CERT_ORIGIN` ni o‘sha reyestrning HTTPS manziliga sozlang. U ayni sertifikatlar bazasini o‘qishi kerak.
- Onlayn rejim uchun Worker va baza ishlashi kerak. HTML faylini oddiy statik hostingga ko‘chirish server xizmatlarini yoqmaydi.

## Sinov doirasi

Yig‘ish va avtomatik tekshiruvlar Node.js 24 da ishlaydi. Excel fayllaridagi hisoblar LibreOffice Calc bilan solishtirildi. Qo‘shimcha testlar audit23.cjs va servertest.mjs ichida. Batafsil qamrov TEKSHIRUV.txt da. Microsoft Excel va Google orqali kirish alohida tekshirishni talab qiladi.
