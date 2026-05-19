# Запит #2 — Custom fetch hook (Zero-shot)

Напиши custom React hook `useUserProfile` для HTTP-запиту.

Endpoint: `https://api.example.com/v1/users/me`
Метод: GET

Hook повинен повертати: { data, loading, error, refetch }.
Використай useState та useEffect (або useCallback для refetch).
Додай скасування запиту при unmount (AbortController).
Типізуй generic для data. Без зайвих залежностей.
