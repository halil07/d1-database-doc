---
title: Index Kullanımı
description: Index oluşturma ve yönetme, multi-column indexes, partial indexes ve performans optimizasyonu.
---

# Ders 14: Index Kullanımı

## Öğrenme Hedefleri

- Index oluşturma ve yönetme
- Multi-column indexes
- Partial indexes
- Performans optimizasyonu

## İçerik

### Index Oluşturma

```sql
CREATE INDEX idx_users_email ON users(email);
```

### Multi-column Index

```sql
CREATE INDEX idx_posts_user_date ON posts(user_id, created_at);
```

### Partial Index

```sql
CREATE INDEX idx_active_orders ON orders(status)
WHERE status != 'completed';
```

### Index Kullanım Kontrolü

```sql
EXPLAIN QUERY PLAN SELECT * FROM users WHERE email = ?;
```

---

## Özet

✅ Index stratejileri
✅ Performans optimizasyonu

## Sonraki Ders

**Read Replication** - Küresel okuma performansı.

---

**Ders Süresi:** 60 dakika
**Zorluk Seviyesi:** Orta
