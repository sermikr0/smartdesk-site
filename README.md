# SmartDesk sayti

SmartDesk mahsulotining marketing sayti. Statik sahifalar uch tilda: ingliz (`/`), rus (`/ru/`), oʻzbek (`/uz/`). Tashqi kutubxonalar yoʻq, faqat Node.js 20+ kerak.

## Ishga tushirish

```bash
npm run dev      # build qiladi va http://127.0.0.1:4321 da ochadi
npm run build    # faqat dist/ papkasini yaratadi
npm start        # tayyor dist/ ni serverda ochadi
```

Port va manzilni oʻzgartirish: `PORT=8080 HOST=0.0.0.0 npm start`.

## Tuzilishi

| Fayl | Vazifasi |
|---|---|
| `site.config.json` | Sayt manzili, kompaniya nomi, email, telefon |
| `src/content/*.mjs` | Barcha matnlar, har bir til alohida faylda |
| `src/template.mjs` | Sahifa tuzilishi (boʻlimlar) |
| `src/mockups.mjs` | Dastur interfeysi illyustratsiyalari (HTML/CSS) |
| `src/icons.mjs` | Ikonalar toʻplami va logotip (SVG) |
| `src/styles.css`, `src/app.js` | Dizayn va interaktivlik |
| `build.mjs` | `dist/` ni yaratadi |
| `server.mjs` | `dist/` ni tarqatadi va forma soʻrovlarini qabul qiladi |

## Sozlash

`site.config.json` ni toʻldiring va qayta build qiling:

- `siteUrl`: saytning toʻliq manzili (masalan `https://example.com`). Toʻldirilsa, canonical havolalar va `sitemap.xml` yaratiladi.
- `legalName`: footerdagi kompaniya nomi.
- `contactEmail`, `phone`: toʻldirilsa, aloqa boʻlimida koʻrinadi.

## Forma soʻrovlari

"Demo soʻrash" formasi `POST /api/lead` ga yuboriladi va `data/leads.jsonl` fayliga yoziladi (har bir qatorda bitta soʻrov, JSON formatida). Bir manzildan 10 daqiqada 5 tadan ortiq soʻrov qabul qilinmaydi.

## Matnni oʻzgartirish

Matn uchala tilda bir xil kalitlar bilan saqlanadi. Biror matnni oʻzgartirsangiz, `en.mjs`, `ru.mjs` va `uz.mjs` fayllarining uchalasida ham yangilang.

Saytdagi barcha daʼvolar dasturning haqiqiy funksiyalariga asoslangan. Yangi funksiya qoʻshilganda yoki raqamlar oʻzgarganda (masalan, bloklanadigan formatlar soni, port), matnni ham yangilang.

## Shriftlar

Inter shrifti sayt ichida saqlanadi (`src/assets/fonts`, SIL Open Font License). Tashqi serverlarga murojaat yoʻq.
