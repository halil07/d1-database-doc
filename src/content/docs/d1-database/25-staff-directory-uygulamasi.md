---
title: Staff Directory Uygulaması
description: Full-stack personel rehberi uygulaması geliştirme, HonoX kullanımı ve R2 ile entegrasyon.
---

# Ders 25: Staff Directory Uygulaması

## Öğrenme Hedefleri

- Full-stack uygulama geliştirme
- HonoX kullanımı
- R2 ile entegrasyon

## İçerik

### Proje Yapısı

```
staff-directory/
├── app/
│   ├── routes/
│   │   ├── index.tsx
│   │   └── admin.tsx
│   └── db.ts
├── migrations/
└── wrangler.toml
```

### Database Schema

```sql
CREATE TABLE employees (
  employee_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  position TEXT,
  location_id INTEGER,
  department_id INTEGER
);
```

---

## Özet

✅ Full-stack app
✅ R2 integration

## Sonraki Ders

**E-commerce Site** - Son proje.

---

**Ders Süresi:** 90 dakika
**Zorluk Seviyesi:** İleri
