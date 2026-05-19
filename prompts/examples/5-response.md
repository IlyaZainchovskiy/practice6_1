# Відповідь #5 — DashboardFilters optimization

## Крок 1–2: Аналіз

- `sortedOptions` — новий масив кожен render → re-render Select.
- `handlers` — новий об'єкт → нестабільний onChange.
- `children` (таблиця) re-render разом із фільтрами.

**Рішення:** `useMemo` для options, `useCallback` для handler, `React.memo` на Select і таблицю.

## Крок 3: Код

```tsx
const Select = React.memo(function Select({ options, onChange }: SelectProps) { /* ... */ });

export function DashboardFilters({ filters, onChange, children }: Props) {
  const sortedOptions = useMemo(
    () => [...filters.categories].sort((a, b) => a.localeCompare(b)),
    [filters.categories],
  );

  const setCategory = useCallback(
    (v: string) => onChange({ ...filters, category: v }),
    [filters, onChange],
  );

  return (
    <>
      <Select options={sortedOptions} onChange={setCategory} />
      {children}
    </>
  );
}
```

## Крок 4: Антипатерни

Зайва мемоізація; для 500 рядків важливіша **віртуалізація** (react-window).

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | CoT обґрунтував memo; ізоляція children |
| **Потребує правок** | Стабілізувати `onChange` у батьківському компоненті |
| **Пропущено** | Віртуалізація таблиці |

**Загальна оцінка:** 9/10
