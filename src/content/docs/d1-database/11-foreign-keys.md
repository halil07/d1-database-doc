---
title: Foreign Keys ve İlişkisel Veritabanı Tasarımı
description: Foreign key constraints, CASCADE, RESTRICT actions ve ilişkisel veritabanı tasarımı. Migration stratejileri.
---

# Ders 11: Foreign Keys ve İlişkisel Veritabanı Tasarımı

## Öğrenme Hedefleri

Bu dersi tamamladıktan sonra:
- Foreign key constraints tanımlayabileceksiniz
- CASCADE, RESTRICT gibi foreign key actions kullanabileceksiniz
- İlişkisel veritabanı tasarımı yapabileceksiniz
- defer_foreign_keys ile migration'lar yapabileceksiniz

## İçerik

### Foreign Key Tanımlama

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  FOREIGN KEY(user_id) REFERENCES users(id)
);
```

### Foreign Key Actions

```sql
-- CASCADE: Alt kayıtları da sil
CREATE TABLE comments (
  post_id INTEGER,
  FOREIGN KEY(post_id) REFERENCES posts(id) ON DELETE CASCADE
);

-- RESTRICT: Silmeyi engelle
CREATE TABLE orders (
  user_id INTEGER,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE RESTRICT
);
```

### Migration ile Foreign Key

```typescript
// Foreign key'leri geçici olarak kapat
await db.exec("PRAGMA defer_foreign_keys = ON");

// Schema değişikliği
await db.exec("ALTER TABLE users ADD COLUMN age INTEGER");

// Yeniden aç
await db.exec("PRAGMA defer_foreign_keys = OFF");
```

---

## Özet

✅ Foreign key tanımlama
✅ CASCADE, RESTRICT actions
✅ Migration stratejileri

## Sonraki Ders

**Local Development** - Yerel geliştirme ortamı kurulumu.

---

**Ders Süresi:** 60 dakika
**Zorluk Seviyesi:** Orta
