import React from "react";
import { createRoot } from "react-dom/client";
import { useOpenIntakeForm, required, email, FormField } from "openintake-react";
import "./style.css";

type Values = { name: string; email: string; message: string };

function App() {
  const form = useOpenIntakeForm<Values>({
    initialValues: { name: "", email: "", message: "" },
    validateOnBlur: true,
    schema: { name: [required()], email: [required(), email()], message: [required()] },
    onSubmit: async (values) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      alert(`Demo submission received for ${values.name}. No data was sent to a server.`);
    }
  });
  return <main>
    <p className="eyebrow">OPENINTAKE · LIVE EXAMPLE</p>
    <h1>A clearer way to build forms.</h1>
    <p className="intro">A tiny React form example with typed values, reusable validation, and accessible field errors.</p>
    <form onSubmit={form.handleSubmit} noValidate>
      <FormField name="name" label="Your name" placeholder="Alex Morgan"
        value={form.values.name} onChange={e => form.setValue("name", e.target.value)}
        onBlur={() => form.setFieldTouched("name")} error={form.touched.name ? form.errors.name : undefined} />
      <FormField name="email" label="Email address" type="email" placeholder="alex@example.com"
        value={form.values.email} onChange={e => form.setValue("email", e.target.value)}
        onBlur={() => form.setFieldTouched("email")} error={form.touched.email ? form.errors.email : undefined} />
      <FormField name="message" label="How can we help?" placeholder="Tell us a little about your project."
        value={form.values.message} onChange={e => form.setValue("message", e.target.value)}
        onBlur={() => form.setFieldTouched("message")} error={form.touched.message ? form.errors.message : undefined} />
      <button disabled={form.isSubmitting}>{form.isSubmitting ? "Submitting…" : "Submit example"}</button>
      <button type="button" className="reset" onClick={form.reset}>Reset form</button>
      <p className="privacy">Demo only. Submissions stay in your browser.</p>
    </form>
  </main>;
}
createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);