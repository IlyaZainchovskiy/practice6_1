# Відповідь #9 — ProductListPage performance

| Severity | Проблема | Метрики | Виправлення |
|----------|----------|---------|-------------|
| Critical | hero-4k без оптимізації | LCP | srcset, WebP, width/height, fetchpriority |
| Critical | heavyFilter на великому масиві | INP | debounce + worker / server search |
| High | sync ads script | LCP, TBT | async + defer / Partytown |
| High | inline onClick у map | INP | стабільний handler |
| Medium | немає віртуалізації | INP | react-window |

**План:** hero → debounce filter → ads → virtualize list.

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | LCP/INP прив'язка, пріоритети, конкретні фікси |
| **Потребує правок** | useMemo вже є — проблема в обсязі даних |
| **Пропущено** | preconnect до CDN |

**Загальна оцінка:** 9/10
