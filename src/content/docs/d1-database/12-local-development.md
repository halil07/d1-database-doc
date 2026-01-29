---
title: Local Development
description: Yerel geliştirme ortamı kurulumu, .wrangler dizini yönetimi, .dev.vars ile environment variables ve local debugging.
---

# Ders 12: Local Development

## Öğrenme Hedefleri

- Local development ortamı kurulumu
- `.wrangler` dizini yönetme
- `.dev.vars` ile environment variables
- Local debugging teknikleri

## İçerik

### Local Development Başlatma

```bash
npx wrangler dev
```

### Local D1 Kullanımı

```bash
npx wrangler d1 execute my-db --local --command "SELECT * FROM users"
```

### Environment Variables

`.dev.vars` dosyası:
```bash
API_KEY=local_key
SECRET=local_secret
```

### Debugging

```bash
WRANGLER_DEBUG=1 npx wrangler dev
```

---

## Özet

✅ Local development kurulumu
✅ Environment variables yönetimi
✅ Debugging teknikleri

## Sonraki Ders

**Remote Development** - Production veritabanı ile çalışma.

---

**Ders Süresi:** 60 dakika
**Zorluk Seviyesi:** Başlangıç
