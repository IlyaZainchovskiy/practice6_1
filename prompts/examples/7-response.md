# Відповідь #7 — BlogArchive grid

```html
<section class="blog-archive" aria-label="Blog posts">
  <article class="post post--featured">…</article>
  <article class="post">…</article>
</section>
```

```css
.blog-archive {
  --grid-gap: 1.25rem;
  display: grid;
  gap: var(--grid-gap);
  grid-template-columns: 1fr;
}

.post--featured { grid-column: 1 / -1; }

@media (min-width: 640px) {
  .blog-archive { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .blog-archive { grid-template-columns: repeat(3, 1fr); }
  .post--featured { grid-column: span 2; grid-row: span 2; }
}
```

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | Mobile-first, CSS variables, featured 2×2 |
| **Потребує правок** | Tablet layout для featured |
| **Пропущено** | `grid-template-areas` (не обов'язково) |

**Загальна оцінка:** 8.5/10
