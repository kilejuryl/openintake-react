import { useCallback, useMemo, useState } from "react";
import type { FormValues, OpenIntakeForm, UseOpenIntakeFormOptions, FieldErrors, ValidationSchema } from "./types";
export function useOpenIntakeForm<T extends FormValues>(options: UseOpenIntakeFormOptions<T>): OpenIntakeForm<T> {
  const { initialValues, onSubmit } = options;
  const schema: ValidationSchema<T> = options.schema ?? {};
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FieldErrors<T>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const validate = useCallback(() => {
    const next: FieldErrors<T> = {};
    for (const key of Object.keys(schema) as (keyof T)[]) {
      for (const validator of schema[key] ?? []) {
        const error = validator(values[key], values);
        if (error) { next[key] = error; break; }
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [schema, values]);
  const setValue = useCallback(<K extends keyof T>(name: K, value: T[K]) => {
    setValues(current => ({ ...current, [name]: value }));
  }, []);
  const setFieldTouched = useCallback((name: keyof T) => {
    setTouched(current => ({ ...current, [name]: true }));
    if (options.validateOnBlur) {
      const error = (schema[name] ?? []).map(v => v(values[name], values)).find(Boolean);
      setErrors(current => { const next = { ...current }; if (error) next[name] = error; else delete next[name]; return next; });
    }
  }, [options.validateOnBlur, schema, values]);
  const handleSubmit = useCallback(async (event?: { preventDefault?: () => void }) => {
    event?.preventDefault?.();
    if (!validate()) {
      setTouched(Object.fromEntries(Object.keys(values).map(key => [key, true])) as Partial<Record<keyof T, boolean>>);
      return;
    }
    setIsSubmitting(true);
    try { await onSubmit(values); } finally { setIsSubmitting(false); }
  }, [onSubmit, validate, values]);
  const reset = useCallback(() => { setValues(initialValues); setErrors({}); setTouched({}); setIsSubmitting(false); }, [initialValues]);
  const isValid = useMemo(() => Object.keys(errors).length === 0, [errors]);
  return { values, errors, touched, isSubmitting, isValid, setValue, setFieldTouched, validate, handleSubmit, reset };
}