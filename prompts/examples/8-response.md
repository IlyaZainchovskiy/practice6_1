# Відповідь #8 — AppErrorBoundary

```tsx
import * as Sentry from '@sentry/react';
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props { children: ReactNode; fallback?: ReactNode; }
interface State { hasError: boolean; }

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    Sentry.captureException(error, { extra: { componentStack: info.componentStack } });
  }

  handleRetry = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          <h1>Щось пішло не так</h1>
          <button type="button" onClick={this.handleRetry}>Спробувати знову</button>
          <a href="/">На головну</a>
        </div>
      );
    }
    return this.props.children;
  }
}

// <AppErrorBoundary><AppRoutes /></AppErrorBoundary>
```

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | Lifecycle + Sentry, role="alert" |
| **Потребує правок** | Retry потребує key remount на children |
| **Пропущено** | `resetKeys` pattern |

**Загальна оцінка:** 7.5/10
