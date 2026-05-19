# Бібліотека промптів для Frontend розробки

Колекція **10 параметризованих промптів** для автоматизації frontend-завдань у React/TypeScript. Приклади тестування — у `prompts/examples/`, звіт оцінки — у `evaluation/results.md`.

## Структура

```
├── prompts/
│   ├── frontend-prompts.ts
│   └── examples/
│       ├── 1-request.md … 10-request.md
│       └── 1-response.md … 10-response.md
├── evaluation/
│   └── results.md
└── README.md
```

## Промпти та техніки

| # | Функція | Тема | Техніка |
|---|---------|------|---------|
| 1 | `generateReactComponent` | React + TS props | Few-shot |
| 2 | `generateFetchHook` | Custom fetch hook | Zero-shot |
| 3 | `accessibilityReview` | ARIA / a11y | Role-based |
| 4 | `generateCssAnimation` | CSS animations | Few-shot |
| 5 | `optimizeRerenders` | useMemo / useCallback | Chain-of-Thought |
| 6 | `generateFormTests` | RTL тести форми | Few-shot |
| 7 | `generateResponsiveGrid` | CSS Grid layout | Zero-shot |
| 8 | `generateErrorBoundary` | Error Boundary | Zero-shot |
| 9 | `performanceCodeReview` | Performance review | CoT + Role-based |
| 10 | `convertClassToFunctional` | Class → hooks | Few-shot |

## Використання

```typescript
import { generateReactComponent } from './prompts/frontend-prompts';

const prompt = generateReactComponent({
  componentName: 'ProductCard',
  description: 'Картка товару з ціною та кнопкою "Купити"',
  props: '{ id: string; title: string; price: number; onAddToCart: (id: string) => void }',
});
```

## Висновки

- **Few-shot** — найкраще для генерації коду з чітким форматом.
- **CoT + Role-based** — для performance та a11y аналізу.
- **Zero-shot** — для стандартних патернів (хуки, grid, error boundary) за умови явних вимог у промпті.

Детальний аналіз: [`evaluation/results.md`](./evaluation/results.md).
