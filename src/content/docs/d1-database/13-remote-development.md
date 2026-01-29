---
title: Remote Development
description: Remote mode ile production testi, remote bindings kullanımı ve CI/CD entegrasyonu.
---

# Ders 13: Remote Development

## Öğrenme Hedefleri

- Remote mode ile production testi
- Remote bindings kullanımı
- CI/CD entegrasyonu

## İçerik

### Remote Development

```bash
npx wrangler dev --remote
```

### Remote Bindings

```toml
[[d1_databases]]
binding = "DB"
database_name = "my-db"
database_id = "xxx"
remote = true  # Her zaman remote kullan
```

---

## Özet

✅ Remote development
✅ CI/CD entegrasyonu

## Sonraki Ders

**Index Kullanımı** - Performans optimizasyonu.

---

**Ders Süresi:** 45 dakika
**Zorluk Seviyesi:** Orta
