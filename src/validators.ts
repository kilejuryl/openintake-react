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
  (value) => {
    if (value == null || value === "") return undefined;
    // Reset stateful expressions so /g and /y validators behave consistently across calls.
    pattern.lastIndex = 0;
    return pattern.test(String(value)) ? undefined : message;
  };
