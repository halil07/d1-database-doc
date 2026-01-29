---
title: Generated Columns ve Import/Export
description: Generated columns oluşturma, veri import/export işlemleri ve bulk operations.
---

# Ders 18: Generated Columns ve Import/Export

## Öğrenme Hedefleri

- Generated columns oluşturma
- Veri import/export işlemleri
- Bulk operations

## İçerik

### Generated Columns

```sql
CREATE TABLE events (
  id INTEGER PRIMARY KEY,
  data TEXT,
  event_type AS (json_extract(data, '$.type')) STORED
);
```

### Import

```bash
npx wrangler d1 execute my-db --file=./data.sql
```

### Export

```typescript
const dump = await db.dump();
return new Response(dump, {
  headers: { "Content-Type": "application/octet-stream" }
});
```

---

## Özet

✅ Generated columns
✅ Import/export

## Sonraki Ders

**Framework Entegrasyonları** - Hono, Prisma.

---

**Ders Süresi:** 75 dakika
**Zorluk Seviyesi:** İleri
