# Запит #4 — CSS animation (Few-shot)

Створи CSS-анімацію для ефекту "slide-up fade-in для toast-повідомлення".

Приклад структури:
```css
.card {
  animation: fadeSlideIn 0.4s ease-out forwards;
}
@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

Параметри:
- Селектор: `.toast-notification`
- Тривалість: 320ms
- Easing: cubic-bezier(0.22, 1, 0.36, 1)

Надай повний CSS (@keyframes + клас), опиши prefers-reduced-motion fallback.
