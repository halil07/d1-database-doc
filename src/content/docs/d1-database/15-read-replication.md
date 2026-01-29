---
title: Read Replication
description: Read replication kavramı, Sessions API kullanımı, bookmark yönetimi ve global performans optimizasyonu.
---

# Ders 15: Read Replication

## Öğrenme Hedefleri

- Read replication kavramı
- Sessions API kullanımı
- Bookmark yönetimi
- Global performans optimizasyonu

## İçerik

### Read Replication Aktifleştirme

Dashboard'dan: D1 > Settings > Enable Read Replication

### Sessions API

```typescript
const session = db.withSession("first-primary");
const { results } = await session
  .prepare("SELECT * FROM posts")
  .run();
```

### Bookmark Kullanımı

```typescript
const session = db.withSession("bookmark-value");
const result = await session.prepare("SELECT * FROM posts").run();
const bookmark = session.getBookmark();
```

---

## Özet

✅ Read replication
✅ Sessions API
✅ Bookmark yönetimi

## Sonraki Ders

**Query Optimization** - Sorgu performansı.

---

**Ders Süresi:** 75 dakika
**Zorluk Seviyesi:** İleri
