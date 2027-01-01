# OpenIntake React

Accessible, lightweight form state and validation utilities for React applications.

OpenIntake is an early-stage open-source project. It provides a small form-state hook, reusable validators, and an accessible field wrapper.

**Version:** 0.1.0 · **Stability:** experimental · **License:** MIT

## Install

```bash
npm install openintake-react
```

React 18 or later is a peer dependency.

## Quick start

```tsx
import { useOpenIntakeForm, required, email, FormField } from "openintake-react";

type ContactValues = { name: string; email: string };

export function ContactForm() {
  const form = useOpenIntakeForm<ContactValues>({
    initialValues: { name: "", email: "" },
    schema: { name: [required()], email: [required(), email()] },
    onSubmit: async (values) => {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values)
      });
    }
  });

  return (
    <form onSubmit={form.handleSubmit} noValidate>
      <FormField name="name" label="Your name"
        value={form.values.name}
        onChange={(event) => form.setValue("name", event.target.value)}
        onBlur={() => form.setFieldTouched("name")}
        error={form.touched.name ? form.errors.name : undefined} />
      <FormField name="email" label="Email address" type="email"
        value={form.values.email}
        onChange={(event) => form.setValue("email", event.target.value)}
        onBlur={() => form.setFieldTouched("email")}
        error={form.touched.email ? form.errors.email : undefined} />
      <button type="submit" disabled={form.isSubmitting}>
        {form.isSubmitting ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
```

## Validators

- `required(message?)`
- `email(message?)`
- `minLength(length, message?)`
- `maxLength(length, message?)`
- `matches(pattern, message?)`

## Hook API

Returns `values`, `errors`, `touched`, `isSubmitting`, `isValid`, `setValue`, `setFieldTouched`, `validate`, `handleSubmit`, and `reset`.

## Roadmap

- [ ] Async and cross-field validation
- [ ] Multi-step form examples
- [ ] Server error integration examples
- [ ] React hook integration tests
- [ ] API review before stable 1.0

## Contributing

Issues and pull requests are welcome. Please add focused tests for behavior changes and update documentation when public APIs change. See CONTRIBUTING.md.

## Security

Do not include secrets or personal data in issues. This project is experimental and should be reviewed before production use.
