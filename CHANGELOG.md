# HisobLab 2.4.0

- **Ustaxona** bo‘limida o‘zbek, rus va ingliz tillaridagi boshqaruvlar paydo bo‘ldi. Kursning asosiy tili o‘zbekcha.
- 42 juft EN/RU funksiya nomini tarjima qilish, ajratkichlar, qavslar va qo‘shtirnoqlarni tekshirish qo‘shildi.
- Bank, kassa, xaridor va yetkazib beruvchi bo‘yicha uchta provodka mashqi qo‘shildi.
- Dars oralig‘i bo‘yicha vazifa berish, ism talab qilmaydigan ixtiyoriy hisobotlar va guruh jamlamasi qo‘shildi.
- Dastur kodi MIT shartlarida. Darslar, test savollari, andozalar va brend bundan mustasno. [Tafsilotlar](RIGHTS.md).
- New standalone modules for formula translation and local classroom summaries. No new runtime dependencies or database migrations.
- New bilingual guides, contributor workflow, screenshots and automated checks. See [verification scope](DEVELOPMENT.md).

# HisobLab 2.3

25-dekabr 2026. To‘qqizta tuzatish va yangi sinovlar TEKSHIRUV.txt da. Boshlash uchun DAVOM_ETISH.txt faylini o‘qing. Quyidagi 2.2 qaydlari avvalgi versiyaga tegishli.

# HisobLab 2.2

HisobLab 2.1 tekshiruv hisobotidagi tartib saqlandi.

## Darslar va natijalar

1. Oxirgi dars o‘chirib yuborilgan bo‘lsa, sayt xabar beradi va kurslar ro‘yxatini ochadi.
2. Serverdagi yangi darsda olingan JSON zaxira tiklanadi. Dars topilmasa ham qaydlar va ballar saqlanadi.
3. Kurslar hamda Imtihonlar bo‘limlari modul savollarini bir xil ro‘yxatdan tanlaydi. 1-modulga qo‘shilgan 181-dars 1–10-darslar bilan birga sinovdan o‘tdi.
4. XLSX manba qiymatlari o‘zgarsa, sayt farqli kataklarni ko‘rsatadi va urinishga 0 ball beradi. Tayyor natija bo‘lmasa, H3 yuklangan jadval bo‘yicha hisoblanadi.
5. Saqlangan yakuniy imtihonni yangidan boshlash alohida tasdiq talab qiladi. Bekor qilish avvalgi javoblarni saqlaydi.
6. Oflayn va server yig‘ish buyruqlari ajratildi. DB manifesti, migratsiyalar, paket versiyalari va natijani tekshirish buyruqlari arxivga kiritildi.

## Boshqaruv va sertifikat

7. Sertifikat holati reyestrdan tekshiriladi. Bekor qilingan hujjatning eski nusxasi ko‘rsatilmaydi va qayta olish tugmasi chiqadi. Internet uzilsa, qayta tekshirish taklif qilinadi.
8. QR kod joriy server yoki CERT_ORIGIN manziliga bog‘lanadi.
9. Administrator yuklangan faylni ko‘radi va olib tashlay oladi.
10. “Asl holat”dan keyin tahrir maydonlari katalogdan yangilanadi.
11. Yangi darsda javob boshlang‘ich jadvalga qo‘yilmaydi. Muallif qo‘shimcha mashq jadvali va formulani o‘zi kiritishi mumkin.
12. Sonli javob uchun avvalgi baholash saqlandi. Endi dars va simulyatorda ball berilishi yoki berilmasligi tushuntiriladi.

## Ko‘rinish va foydalanish

13. Portfolio yopiq bo‘limlardagi to‘liq matnni ham chop etadi. Sertifikat alohida bitta A4 betga chiqadi.
14. Simulyatorda F4 bilan B2 → $B$2 → B$2 → $B2 → B2 almashtiriladi.
15. Yuqori qidiruv va formulalar sahifasi ruscha hamda inglizcha nomlarni taniydi. Natija topilmasa, xabar chiqadi.
16. Fayl tanlash tugmasi takrorlanmaydi. Uni Enter yoki bo‘sh joy tugmasi bilan ishlatish mumkin.
17. Ikonka tugmalari, forma maydonlari va rasmlar uchun maxsus imkoniyatlar yaxshilandi.
18. Dars ochilishi, tanlangan bosqich va o‘zgartirilgan sarlavha saqlanadi. “Davom etish” oxirgi bosqichni ochadi.

## Tekshiruv natijalari

- 180 ta XLSX fayli, 720 ta dars bosqichi, 180 ta dars testi, 15 ta modul imtihoni va 36 ta oraliq sinov tekshirildi. Yakuniy imtihon 25-savoldan davom ettirilib, 180 ta javob bilan yakunlandi.
- 14 ta asosiy bo‘lim 320, 360, 390, 768, 1051 va 1440 px kengliklarda sinaldi. Chrome dvigatelida 390 va 1440 px kengliklarda 13 tadan bo‘limning boshlang‘ich ko‘rinishi 2.1 bilan bir xil chiqdi. Sozlamalarda takroriy fayl tanlagich olib tashlangani uchun bu bo‘lim alohida tekshirildi.
- 2.1 dagi uchta sinov zaxirasi 2.2 ga ko‘chirildi. Jumladan, 180 ta dars natijasi saqlandi.
- Toza papkada npm ci, oflayn va server yig‘ish, npm test va manifest tekshiruvi muvaffaqiyatli yakunlandi.
