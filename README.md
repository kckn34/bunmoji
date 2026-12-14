# Bunmoji

[Web](https://bunmoji-tr.vercel.app) · [Cloudflare Pages](https://bunmoji-tr.pages.dev)

Ücretsiz, Türkçe ve İngilizce tavşan editörü. One Bun veya Two Buns ile başla. Mimik, tüy rengi, meyve, kıyafet, forma, gözlük, başlık, yazı ve arka plan seç. Paketlerim içinde mimikleri ve favorileri seçip tarayıcıya kaydet. Tek tek indir veya ZIP dosyasını açıp WhatsApp’ta Çıkartmalar → Oluştur ile resimleri ekle. ZIP doğrudan kurulabilen bir WhatsApp paketi değildir.

Free bilingual bunny editor. Create a solo or duo portrait, customize each bun, and save your favorite combinations. My packs stores named sets of 512 px stickers locally. Download individual images or unzip a selection and use Stickers → Create in WhatsApp. No account, external image service, backend, ad network or analytics library is required.

## Local build

Use Node.js 22 or newer. No production dependencies are needed.

```sh
node build.mjs
node preview.cjs
```

Open http://127.0.0.1:4180 or the generated index.html. Optional browser tests use Playwright and an installed Chrome browser. Run `node qa.cjs` after building.

## Deployment

Cloudflare Pages builds main with `node build.mjs` into dist. Vercel runs `node build.mjs --vercel` using the included configuration. Both serve static files only. The build computes CSP hashes from the embedded script and stylesheet. Serve files without HTML rewriting. Do not publish the working directory.

## Credits

MIT for software including portions adapted from [Catmoji](https://github.com/kckn34/catmoji). See LICENSE. Nunito is bundled with its SIL Open Font License in assets/OFL.txt. The bunny was adapted from a reference using AI. The scenery was AI-generated for Bunmoji. The artwork is separate from the code license. Shirt patterns contain no club badges or sponsors. No association with WhatsApp or sports clubs is implied. Only use photos you have permission to use.

[Privacy](PRIVACY.md) · [Security](SECURITY.md) · [Rights requests](mailto:kckn34@gmail.com)
