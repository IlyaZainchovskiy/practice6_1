# Відповідь #3 — A11y review ConfirmDialog

| Проблема | Серйозність | Рекомендація | Приклад виправлення |
|----------|-------------|--------------|---------------------|
| Немає `aria-modal="true"` | High | Оголосити модальність | `role="dialog" aria-modal="true"` |
| Відсутній `aria-labelledby` / `aria-describedby` | High | Зв'язати заголовок і опис | `aria-labelledby="confirm-title"` |
| Focus не trapped | Critical | Focus trap + return focus | `useFocusTrap` або Radix Dialog |
| Немає Escape | High | Закриття по Escape | `keydown` listener → onCancel |
| Кнопки без `type="button"` | Medium | Уникнути submit | `type="button"` |
| Лише колір для danger | Medium | Не покладатися на `.danger` | Текст + `aria-label` |
| Немає reduced motion | Medium | `prefers-reduced-motion` | Вимкнути animation |

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | Структурована таблиця, focus trap, aria-modal |
| **Потребує правок** | Початковий focus на першому елементі |
| **Пропущено** | Portal для overlay |

**Загальна оцінка:** 9/10
