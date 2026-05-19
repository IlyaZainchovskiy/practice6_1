/**
 * Бібліотека параметризованих промптів для frontend-розробки.
 *
 * Техніки промптингу:
 * - Zero-shot: прямий запит без прикладів
 * - Few-shot: запит з прикладами бажаного формату
 * - Chain-of-Thought (CoT): покрокове міркування
 * - Role-based: експертна роль AI
 */

// ─── 1. React компонент з TypeScript props ───────────────────────────────────
// Техніка: Few-shot
export function generateReactComponent(params: {
  componentName: string;
  description: string;
  props: string;
}): string {
  const { componentName, description, props } = params;
  return `Створи React-компонент на TypeScript.

Приклад бажаного стилю:
\`\`\`tsx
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
\`\`\`

Завдання: реалізуй компонент \`${componentName}\`.
Опис: ${description}
Props (інтерфейс): ${props}

Вимоги: named export, строга типізація props, без any, функціональний компонент.`;
}

// ─── 2. Custom hook для fetch ────────────────────────────────────────────────
// Техніка: Zero-shot
export function generateFetchHook(params: {
  hookName: string;
  endpoint: string;
  method?: string;
}): string {
  const { hookName, endpoint, method = 'GET' } = params;
  return `Напиши custom React hook \`${hookName}\` для HTTP-запиту.

Endpoint: ${endpoint}
Метод: ${method}

Hook повинен повертати: { data, loading, error, refetch }.
Використай useState та useEffect (або useCallback для refetch).
Додай скасування запиту при unmount (AbortController).
Типізуй generic для data. Без зайвих залежностей.`;
}

// ─── 3. Accessibility review (ARIA) ──────────────────────────────────────────
// Техніка: Role-based
export function accessibilityReview(params: {
  componentName: string;
  componentCode: string;
  context: string;
}): string {
  const { componentName, context, componentCode } = params;
  return `Ти — Senior Accessibility Engineer (WCAG 2.1 AA, WAI-ARIA 1.2).

Проведи accessibility review компонента \`${componentName}\`.
Контекст використання: ${context}

Код компонента:
\`\`\`tsx
${componentCode}
\`\`\`

Перевір: семантику HTML, ARIA-атрибути, keyboard navigation, focus management, контраст, screen reader labels.
Формат відповіді: таблиця (проблема | серйозність | рекомендація | приклад виправлення).`;
}

// ─── 4. CSS animation ─────────────────────────────────────────────────────────
// Техніка: Few-shot
export function generateCssAnimation(params: {
  effectName: string;
  duration: string;
  easing: string;
  targetSelector: string;
}): string {
  const { effectName, duration, easing, targetSelector } = params;
  return `Створи CSS-анімацію для ефекту "${effectName}".

Приклад структури:
\`\`\`css
.card {
  animation: fadeSlideIn 0.4s ease-out forwards;
}
@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
\`\`\`

Параметри:
- Селектор: ${targetSelector}
- Тривалість: ${duration}
- Easing: ${easing}

Надай повний CSS (@keyframes + клас), опиши prefers-reduced-motion fallback.`;
}

// ─── 5. Оптимізація re-renders ───────────────────────────────────────────────
// Техніка: Chain-of-Thought (CoT)
export function optimizeRerenders(params: {
  componentName: string;
  problemDescription: string;
  codeSnippet: string;
}): string {
  const { componentName, problemDescription, codeSnippet } = params;
  return `Компонент \`${componentName}\` має проблему з зайвими re-renders: ${problemDescription}

Код:
\`\`\`tsx
${codeSnippet}
\`\`\`

Дій покроково (Chain-of-Thought):
1. Визнач, які props/state змінюються і що тригерить re-render.
2. Оціни, чи потрібні useMemo, useCallback, React.memo — і чому.
3. Запропонуй оптимізований код з коментарями до кожного хука.
4. Попередь про антипатерни (зайва мемоізація).

Покажи міркування для кожного кроку, потім фінальний код.`;
}

// ─── 6. React Testing Library — тести форми ───────────────────────────────────
// Техніка: Few-shot
export function generateFormTests(params: {
  formComponentName: string;
  fields: string;
  submitBehavior: string;
}): string {
  const { formComponentName, fields, submitBehavior } = params;
  return `Напиши тести React Testing Library для форми \`${formComponentName}\`.

Приклад підходу:
\`\`\`tsx
it('shows validation error for empty email', async () => {
  render(<LoginForm />);
  await userEvent.click(screen.getByRole('button', { name: /submit/i }));
  expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
});
\`\`\`

Поля форми: ${fields}
Поведінка submit: ${submitBehavior}

Покрий: рендер полів, валідацію, успішний submit, помилку API.
Використовуй userEvent, getByRole, без testId де можливо.`;
}

// ─── 7. Responsive grid (CSS Grid) ───────────────────────────────────────────
// Техніка: Zero-shot
export function generateResponsiveGrid(params: {
  layoutName: string;
  breakpoints: string;
  columnsDesktop: string;
  columnsMobile: string;
}): string {
  const { layoutName, breakpoints, columnsDesktop, columnsMobile } = params;
  return `Створи responsive grid layout "${layoutName}" на чистому CSS Grid.

Breakpoints: ${breakpoints}
Desktop: ${columnsDesktop}
Mobile: ${columnsMobile}

Вимоги: mobile-first, gap через CSS variables, без фреймворків.
Надай HTML-структуру (мінімальну) та повний CSS з media queries.`;
}

// ─── 8. Error Boundary ─────────────────────────────────────────────────────────
// Техніка: Zero-shot
export function generateErrorBoundary(params: {
  boundaryName: string;
  fallbackUI: string;
  loggingTarget?: string;
}): string {
  const { boundaryName, fallbackUI, loggingTarget = 'console' } = params;
  return `Реалізуй React Error Boundary \`${boundaryName}\`.

Fallback UI: ${fallbackUI}
Логування помилок: ${loggingTarget}

Class component або react-error-boundary — обґрунтуй вибір.
Покажи: getDerivedStateFromError, componentDidCatch (або equivalent), типізацію props children + fallback.
Додай приклад обгортки дерева компонентів.`;
}

// ─── 9. Code review — performance ────────────────────────────────────────────
// Техніка: Chain-of-Thought (CoT) + Role-based
export function performanceCodeReview(params: {
  fileName: string;
  code: string;
  metrics?: string;
}): string {
  const { fileName, code, metrics = 'LCP, INP, bundle size' } = params;
  return `Ти — Staff Frontend Engineer, спеціалізація: Web Performance.

Проведи code review файлу \`${fileName}\` з фокусом на: ${metrics}.

Код:
\`\`\`tsx
${code}
\`\`\`

Аналізуй покроково:
1. Render path — зайві renders, важкі обчислення в render.
2. Network — waterfall, lazy loading, code splitting.
3. Assets — зображення, шрифти, third-party scripts.
4. Пріоритизуй findings: Critical / High / Medium / Low.

Для кожної проблеми: опис, вплив на метрики, конкретне виправлення.`;
}

// ─── 10. Class → Functional component ────────────────────────────────────────
// Техніка: Few-shot
export function convertClassToFunctional(params: {
  className: string;
  classCode: string;
}): string {
  const { className, classCode } = params;
  return `Конвертуй class component у functional component з хуками.

Приклад трансформації:
- componentDidMount → useEffect(..., [])
- this.state → useState
- this.setState → setter function

Class component \`${className}\`:
\`\`\`tsx
${classCode}
\`\`\`

Збережи поведінку 1:1. Поясни мапінг lifecycle → hooks у коментарях.`;
}

export const frontendPrompts = {
  generateReactComponent,
  generateFetchHook,
  accessibilityReview,
  generateCssAnimation,
  optimizeRerenders,
  generateFormTests,
  generateResponsiveGrid,
  generateErrorBoundary,
  performanceCodeReview,
  convertClassToFunctional,
} as const;
