# Запит #3 — Accessibility review (Role-based)

Ти — Senior Accessibility Engineer (WCAG 2.1 AA, WAI-ARIA 1.2).

Проведи accessibility review компонента `ConfirmDialog`.
Контекст використання: модальне вікно підтвердження видалення облікового запису

Код компонента:
```tsx
export function ConfirmDialog({ open, onConfirm, onCancel }: Props) {
  if (!open) return null;
  return (
    <div className="overlay">
      <motion.div className="dialog" role="dialog">
        <h2>Видалити акаунт?</h2>
        <p>Цю дію неможливо скасувати.</p>
        <button onClick={onCancel}>Скасувати</button>
        <button onClick={onConfirm} className="danger">Видалити</button>
      </motion.div>
    </div>
  );
}
```

Перевір: семантику HTML, ARIA-атрибути, keyboard navigation, focus management, контраст, screen reader labels.
Формат відповіді: таблиця (проблема | серйозність | рекомендація | приклад виправлення).
