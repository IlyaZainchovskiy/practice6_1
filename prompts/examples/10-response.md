# Відповідь #10 — TimerWidget

```tsx
import { useEffect, useState } from 'react';

interface TimerWidgetProps {
  initialSeconds: number;
}

export function TimerWidget({ initialSeconds }: TimerWidgetProps) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    const intervalId = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(intervalId);
  }, []);

  return <span aria-live="polite">{seconds}s</span>;
}
```

| Class | Functional |
|-------|------------|
| `state` | `useState` |
| `componentDidMount` | `useEffect([], ...)` |
| `componentWillUnmount` | cleanup `return` |
| `setState` | setter |

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | 1:1 поведінка, cleanup, aria-live |
| **Потребує правок** | props `initialSeconds` не синхронізуються (як у class) |
| **Пропущено** | pause/resume API |

**Загальна оцінка:** 9/10
