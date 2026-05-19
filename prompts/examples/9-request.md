# Запит #9 — Performance code review (CoT + Role-based)

Ти — Staff Frontend Engineer, спеціалізація: Web Performance.

Проведи code review файлу `ProductListPage.tsx` з фокусом на: LCP, INP, bundle size.

Код:
```tsx
export default function ProductListPage() {
  const [q, setQ] = useState('');
  const products = useMemo(() => heavyFilter(ALL_PRODUCTS, q), [q]);
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.ads.example/tag.js';
    document.body.appendChild(script);
  }, []);
  return (
    <div>
      <img src="/hero-4k.jpg" />
      <input value={q} onChange={(e) => setQ(e.target.value)} />
      {products.map((p) => (
        <ProductCard key={p.id} {...p} onClick={() => track('click', p.id)} />
      ))}
    </div>
  );
}
```

Аналізуй покроково: render path, network, assets. Пріоритизуй: Critical / High / Medium / Low.
