# Відповідь #1 — ProductCard

```tsx
interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  onAddToCart: (id: string) => void;
  isLoading?: boolean;
}

export function ProductCard({
  id,
  title,
  price,
  imageUrl,
  onAddToCart,
  isLoading = false,
}: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
  }).format(price);

  return (
    <article className="product-card">
      <img src={imageUrl} alt={title} loading="lazy" width={320} height={240} />
      <h3>{title}</h3>
      <p className="product-card__price">{formattedPrice}</p>
      <button
        type="button"
        onClick={() => onAddToCart(id)}
        disabled={isLoading}
        aria-busy={isLoading}
        aria-label={`Додати ${title} у кошик`}
      >
        {isLoading ? 'Додаємо…' : 'У кошик'}
      </button>
    </article>
  );
}
```

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | Named export, строгий інтерфейс, UAH форматування, `aria-busy`, lazy image |
| **Потребує правок** | Форматування ціни варто винести в утиліту при повторному використанні |
| **Пропущено** | Focus styles для кнопки — додати в CSS |

**Загальна оцінка:** 8.5/10
