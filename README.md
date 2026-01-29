# D1 Dökümantasyonu

[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)

## 🚀 Proje Hakkında

Bu proje, Cloudflare D1 database için kapsamlı Türkçe dökümantasyon sunmaktadır. D1, Cloudflare Workers ile entegre çalışan, SQLite tabanlı dağıtık SQL veritabanıdır.

### Özellikler

- Edge'de çalışan SQL veritabanı
- SQLite uyumlu
- Düşük gecikme süresi
- Otomatik replicasyon
- Wrangler CLI ile kolay yönetim
- Hono, Prisma gibi frameworklerle entegrasyon

## 📁 Proje Yapısı

```
.
├── public/
├── src/
│   ├── assets/
│   ├── content/
│   │   └── docs/
│   │       └── d1-database/
│   └── content.config.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## 🧞 Komutlar

| Komut                    | Açıklama                                        |
| :----------------------- | :---------------------------------------------- |
| `npm install`            | Bağımlılıkları yükler                           |
| `npm run dev`            | Yerel geliştirme sunucusunu başlatır (4321)     |
| `npm run build`          | Prodüksiyon için build alır                    |
| `npm run preview`        | Build'i lokal olarak önizler                    |
| `npm run astro ...`      | Astro CLI komutlarını çalıştırır                |

## 🔗 Kaynaklar

- [Cloudflare D1 Resmi Dökümantasyon](https://developers.cloudflare.com/d1/)
- [Starlight Dökümantasyonu](https://starlight.astro.build/)
- [Astro Dökümantasyonu](https://docs.astro.build)
