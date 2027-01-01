import type { Validator } from "./types";
export const required = (message = "This field is required."): Validator<unknown> =>
  (value) => value === undefined || value === null || String(value).trim() === "" ? message : undefined;
export const email = (message = "Enter a valid email address."): Validator<unknown> =>
  (value) => value == null || value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value)) ? undefined : message;
export const minLength = (length: number, message = `Use at least ${length} characters.`): Validator<unknown> =>
  (value) => value == null || String(value).length >= length ? undefined : message;
export const maxLength = (length: number, message = `Use no more than ${length} characters.`): Validator<unknown> =>
  (value) => value == null || String(value).length <= length ? undefined : message;
export const matches = (pattern: RegExp, message = "The value has an invalid format."): Validator<unknown> =>
  (value) => value == null || value === "" || pattern.test(String(value)) ? undefined : message;
