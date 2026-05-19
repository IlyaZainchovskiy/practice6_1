# Запит #1 — React компонент (Few-shot)

Створи React-компонент на TypeScript.

Приклад бажаного стилю:
```tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button type="button" onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
```

Завдання: реалізуй компонент `ProductCard`.
Опис: Картка товару в каталозі e-commerce з зображенням, назвою, ціною в UAH та кнопкою додавання в кошик
Props (інтерфейс): `{ id: string; title: string; price: number; imageUrl: string; onAddToCart: (id: string) => void; isLoading?: boolean }`

Вимоги: named export, строга типізація props, без any, функціональний компонент.
