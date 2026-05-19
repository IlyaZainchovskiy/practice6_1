# Запит #5 — Оптимізація re-renders (CoT)

Компонент `DashboardFilters` має проблему: при зміні одного фільтра перерендерюється таблиця з 500 рядків.

Код:
```tsx
export function DashboardFilters({ filters, onChange, children }: Props) {
  const sortedOptions = filters.categories.slice().sort((a, b) => a.localeCompare(b));
  const handlers = {
    setCategory: (v: string) => onChange({ ...filters, category: v }),
  };
  return (
    <div>
      <Select options={sortedOptions} onChange={handlers.setCategory} />
      {children}
    </div>
  );
}
```

Дій покроково (Chain-of-Thought):
1. Визнач, що тригерить re-render.
2. Оціни useMemo, useCallback, React.memo.
3. Запропонуй оптимізований код.
4. Попередь про антипатерни.
