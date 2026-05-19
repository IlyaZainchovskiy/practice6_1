# Відповідь #2 — useUserProfile

```tsx
import { useCallback, useEffect, useState } from 'react';

interface UserProfile {
  id: string;
  email: string;
  displayName: string;
}

interface UseUserProfileResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useUserProfile(): UseUserProfileResult<UserProfile> {
  const [data, setData] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('https://api.example.com/v1/users/me', {
          method: 'GET',
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setData(await res.json());
      } catch (e) {
        if ((e as Error).name !== 'AbortError') {
          setError(e instanceof Error ? e : new Error('Unknown error'));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [tick]);

  return { data, loading, error, refetch };
}
```

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | AbortController, refetch, ігнор AbortError, типізація |
| **Потребує правок** | Race при швидкому refetch — request id |
| **Пропущено** | Кешування (React Query / SWR) для production |

**Загальна оцінка:** 8/10
