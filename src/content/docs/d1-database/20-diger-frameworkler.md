---
title: Diğer Frameworkler
description: Remix ve SvelteKit ile D1 entegrasyonu, Python Workers ve diğer platformlarla çalışma.
---

# Ders 20: Diğer Frameworkler

## Öğrenme Hedefleri

- Remix ile D1
- SvelteKit ile D1
- Python Workers

## İçerik

### Remix ile D1

```typescript
export const loader = async ({ context }) => {
  const { results } = await context.cloudflare.env.DB
    .prepare('SELECT * FROM users')
    .run();
  return results;
};
```

### SvelteKit ile D1

```typescript
export async function GET({ platform }) {
  const { results } = await platform.env.DB
    .prepare('SELECT * FROM users')
    .run();
  return new Response(JSON.stringify(results));
}
```

### Python Workers

```python
from workers import WorkerEntrypoint

class Default(WorkerEntrypoint):
    async def fetch(self, request):
        results = await self.env.DB.prepare(
            "SELECT * FROM users"
        ).run()
        return Response.json(results)
```

---

## Özet

✅ Framework entegrasyonları
✅ Platform çeşitliliği

## Sonraki Ders

**Debugging ve Error Handling** - Hata yönetimi.

---

**Ders Süresi:** 60 dakika
**Zorluk Seviyesi:** İleri
