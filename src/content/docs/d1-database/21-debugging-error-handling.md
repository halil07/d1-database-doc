---
title: Debugging ve Error Handling
description: Error types ve handling, retry stratejileri, logging techniques ve debugging best practices.
---

# Ders 21: Debugging ve Error Handling

## Öğrenme Hedefleri

- Error types ve handling
- Retry stratejileri
- Logging techniques

## İçerik

### Error Types

```typescript
// D1_EXEC_ERROR
// D1_TYPE_ERROR
// D1_COLUMN_NOTFOUND

try {
  await db.exec("INVALID SQL");
} catch (error) {
  console.error("D1 Error:", error.message);
}
```

### Retry Logic

```typescript
async function retryQuery<T>(
  query: () => Promise<T>,
  maxRetries = 3
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await query();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(r => setTimeout(r, Math.pow(2, i) * 100));
    }
  }
}
```

---

## Özet

✅ Error handling
✅ Retry strategies

## Sonraki Ders

**Metrics ve Analytics** - Monitoring.

---

**Ders Süresi:** 60 dakika
**Zorluk Seviyesi:** İleri
