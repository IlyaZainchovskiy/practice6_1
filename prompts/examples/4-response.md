# Відповідь #4 — Toast animation

```css
.toast-notification {
  --toast-duration: 320ms;
  --toast-easing: cubic-bezier(0.22, 1, 0.36, 1);
  animation: toastSlideUpFadeIn var(--toast-duration) var(--toast-easing) forwards;
}

@keyframes toastSlideUpFadeIn {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .toast-notification {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
```

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | CSS variables, keyframes, reduced-motion |
| **Потребує правок** | `will-change` лише під час анімації |
| **Пропущено** | Exit-анімація при dismiss |

**Загальна оцінка:** 8.5/10
