# Запит #6 — RTL тести форми (Few-shot)

Напиши тести React Testing Library для форми `RegistrationForm`.

Приклад підходу:
```tsx
it('shows validation error for empty email', async () => {
  render(<LoginForm />);
  await userEvent.click(screen.getByRole('button', { name: /submit/i }));
  expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
});
```

Поля форми: email, password (min 8), confirmPassword, acceptTerms (checkbox)
Поведінка submit: POST /api/register, redirect на /welcome при 201

Покрий: рендер полів, валідацію, успішний submit, помилку API.
Використовуй userEvent, getByRole, без testId де можливо.
