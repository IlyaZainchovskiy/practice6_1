# Відповідь #6 — RegistrationForm tests

```tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RegistrationForm } from './RegistrationForm';

const mockFetch = vi.fn();
beforeEach(() => vi.stubGlobal('fetch', mockFetch));

it('renders all form fields', () => {
  render(<RegistrationForm />);
  expect(screen.getByRole('textbox', { name: /email/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
  expect(screen.getByRole('checkbox', { name: /terms/i })).toBeInTheDocument();
});

it('shows validation when password too short', async () => {
  const user = userEvent.setup();
  render(<RegistrationForm />);
  await user.type(screen.getByLabelText(/^password$/i), 'abc');
  await user.click(screen.getByRole('button', { name: /register/i }));
  expect(await screen.findByText(/at least 8 characters/i)).toBeInTheDocument();
});

it('submits successfully', async () => {
  const user = userEvent.setup();
  mockFetch.mockResolvedValueOnce({ ok: true, status: 201 });
  const onSuccess = vi.fn();
  render(<RegistrationForm onSuccess={onSuccess} />);
  // fill valid form...
  await waitFor(() => expect(onSuccess).toHaveBeenCalledWith('/welcome'));
});

it('shows API error', async () => {
  mockFetch.mockResolvedValueOnce({
    ok: false,
    status: 409,
    json: async () => ({ message: 'Email taken' }),
  });
  // ...
  expect(await screen.findByRole('alert')).toHaveTextContent(/email taken/i);
});
```

---

## Верифікація

| Критерій | Оцінка |
|----------|--------|
| **Добре** | getByRole, userEvent.setup, alert для API |
| **Потребує правок** | Helper `fillValidForm()` замість коментарів |
| **Пропущено** | Тест mismatch confirmPassword |

**Загальна оцінка:** 8/10
