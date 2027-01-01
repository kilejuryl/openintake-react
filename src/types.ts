export type FormValues = Record<string, unknown>;
export type FieldErrors<T extends FormValues> = Partial<Record<keyof T, string>>;
export type Validator<T> = (value: T, values: FormValues) => string | undefined;
export type ValidationSchema<T extends FormValues> = { [K in keyof T]?: Validator<T[K]>[] };
export interface UseOpenIntakeFormOptions<T extends FormValues> {
  initialValues: T;
  schema?: ValidationSchema<T>;
  validateOnBlur?: boolean;
  onSubmit: (values: T) => void | Promise<void>;
}
export interface OpenIntakeForm<T extends FormValues> {
  values: T; errors: FieldErrors<T>; touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean; isValid: boolean;
  setValue: <K extends keyof T>(name: K, value: T[K]) => void;
  setFieldTouched: (name: keyof T) => void;
  validate: () => boolean;
  handleSubmit: (event?: { preventDefault?: () => void }) => Promise<void>;
  reset: () => void;
}