---
title: Hono ve Prisma ile D1
description: Hono framework ve Prisma ORM ile D1 entegrasyonu, type-safe sorgular ve framework best practices.
---

# Ders 19: Hono ve Prisma ile D1

## Öğrenme Hedefleri

- Hono framework ile D1 entegrasyonu
- Prisma ORM kullanımı
- Type-safe sorgular

## İçerik

### Hono ile D1

```typescript
import { Hono } from 'hono';

const app = new Hono<{ Bindings: Env }>();

app.get('/users', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM users').run();
  return c.json(results);
});
```

### Prisma ile D1

```typescript
import { PrismaClient } from '@prisma/client';
import { PrismaD1 } from '@prisma/adapter-d1';

const prisma = new PrismaClient({
  adapter: new PrismaD1(),
});

const users = await prisma.user.findMany();
```

---

## Özet

✅ Hono integration
✅ Prisma ORM

## Sonraki Ders

**Diğer Frameworkler** - Remix, SvelteKit.

---

**Ders Süresi:** 75 dakika
**Zorluk Seviyesi:** İleri
