---
title: Metrics ve Analytics
description: GraphQL Analytics API, custom metrics, monitoring dashboard ve D1 performans takibi.
---

# Ders 22: Metrics ve Analytics

## Öğrenme Hedefleri

- GraphQL Analytics API
- Custom metrics
- Monitoring dashboard

## İçerik

### GraphQL Analytics

```typescript
const query = `
  query {
    viewer {
      accounts(filter: { accountTag: "${accountTag}" }) {
        d1AnalyticsAdaptiveGroups(
          filter: { databaseId: "${databaseId}" }
          limit: 100
        ) {
          sum { readQueries, writeQueries }
          dimensions { date }
        }
      }
    }
  }
`;
```

### Wrangler Insights

```bash
npx wrangler d1 insights my-db --sort-by=time --limit=10
```

---

## Özet

✅ Monitoring
✅ Analytics

## Sonraki Ders

**Limits, Pricing ve Security** - Platform bilgileri.

---

**Ders Süresi:** 60 dakika
**Zorluk Seviyesi:** Orta
