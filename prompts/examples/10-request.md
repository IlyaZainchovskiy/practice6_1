# Запит #10 — Class → Functional (Few-shot)

Конвертуй class component у functional component з хуками.

Class component `TimerWidget`:
```tsx
export class TimerWidget extends React.Component<{ initialSeconds: number }, { seconds: number }> {
  private intervalId?: ReturnType<typeof setInterval>;
  state = { seconds: this.props.initialSeconds };

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((s) => ({ seconds: s.seconds + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  render() {
    return <span aria-live="polite">{this.state.seconds}s</span>;
  }
}
```

Збережи поведінку 1:1. Поясни мапінг lifecycle → hooks.
