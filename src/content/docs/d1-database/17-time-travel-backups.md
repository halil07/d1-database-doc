---
title: Time Travel ve Backups
description: Time Travel kavramı, bookmark kullanımı, point-in-time recovery ve backup stratejileri.
---

# Ders 17: Time Travel ve Backups

## Öğrenme Hedefleri

- Time Travel kavramı
- Bookmark kullanımı
- Point-in-time recovery
- Backup stratejileri

## İçerik

### Time Travel

```bash
# Bookmark görüntüle
npx wrangler d1 time-travel info my-db

# Timestamp'e geri dön
npx wrangler d1 time-travel restore my-db --timestamp=1234567890
```

### Backup

```bash
# Backup oluştur
npx wrangler d1 backup create my-db

# Backup listele
npx wrangler d1 backup list my-db
```

---

## Özet

✅ Time Travel
✅ Backup yönetimi

## Sonraki Ders

**Generated Columns ve Import/Export** - İleri seviye özellikler.

---

**Ders Süresi:** 60 dakika
**Zorluk Seviyesi:** İleri
