---
title: Query Optimization
description: Sorgu performansı analizi, EXPLAIN QUERY PLAN kullanımı, index optimizasyonu ve query best practices.
---

# Ders 16: Query Optimization

## Öğrenme Hedefleri

- Sorgu performansı analizi
- EXPLAIN QUERY PLAN kullanımı
- Index optimizasyonu
- Best practices

## İçerik

### Query Plan Analizi

```sql
EXPLAIN QUERY PLAN SELECT * FROM users WHERE email = ?
```

### Performans İpuçları

- ✅ Index'li sütunları kullanın
- ✅ SELECT * yerine gerekli sütunları
- ✅ LIMIT kullanın
- ❌ Function calls in WHERE

---

## Özet

✅ Query optimization
✅ Performance analysis

## Sonraki Ders

**Time Travel** - Point-in-time recovery.

---

**Ders Süresi:** 60 dakika
**Zorluk Seviyesi:** İleri
